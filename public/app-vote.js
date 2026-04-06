let web3, contract, accounts, currentPhase;

async function init() {
  const statusEl = document.getElementById('status');
  const phaseEl = document.getElementById('phase-badge');

  if (!window.ethereum) {
    statusEl.textContent = '❌ MetaMask not found. Please install it.';
    return;
  }

  try {
    web3 = new Web3(window.ethereum);
    accounts = await ethereum.request({ method: 'eth_requestAccounts' });
    statusEl.textContent = '✓ Connected: ' + accounts[0];

    const res = await fetch('/contract');
    if (!res.ok) throw new Error('Contract not deployed');
    const { abi, address } = await res.json();
    contract = new web3.eth.Contract(abi, address);

    currentPhase = parseInt(await contract.methods.currentPhase().call());
    const phaseNames = ['Registration', 'Voting', 'Done'];
    phaseEl.textContent = 'Phase: ' + phaseNames[currentPhase];

    await renderContestants();
  } catch (err) {
    statusEl.textContent = '❌ Error: ' + err.message;
    console.error(err);
  }
}

async function renderContestants() {
  const list = document.getElementById('contestants-list');
  const count = parseInt(await contract.methods.contestantCount().call());

  if (count === 0) {
    list.innerHTML = '<div id="empty">No contestants added yet. Visit Admin Panel.</div>';
    return;
  }

  const voterInfo = await contract.methods.voters(accounts[0]).call();
  const hasVoted = voterInfo.hasVoted;
  const isRegistered = voterInfo.isRegistered;
  const inVotingPhase = currentPhase === 1;

  list.innerHTML = '';
  for (let i = 1; i <= count; i++) {
    const result = await contract.methods.getContestant(i).call();
    const id = result[0];
    const name = result[1];
    const votes = result[2];

    const card = document.createElement('div');
    card.className = 'contestant-card';

    let btnHtml = '';
    if (inVotingPhase && isRegistered && !hasVoted) {
      btnHtml = `<button class="vote-btn" onclick="castVote(${id})">Vote</button>`;
    } else if (hasVoted) {
      btnHtml = `<button class="vote-btn" disabled>Voted</button>`;
    } else if (!isRegistered && inVotingPhase) {
      btnHtml = `<button class="vote-btn" disabled>Not Registered</button>`;
    } else {
      btnHtml = `<button class="vote-btn" disabled>${currentPhase === 0 ? 'Not Open' : 'Closed'}</button>`;
    }

    card.innerHTML = `
      <div>
        <div class="c-name">${name}</div>
        <div class="c-votes">${votes} vote${votes != 1 ? 's' : ''}</div>
      </div>
      ${btnHtml}
    `;
    list.appendChild(card);
  }
}

async function castVote(id) {
  const statusEl = document.getElementById('status');
  statusEl.textContent = 'Submitting vote to blockchain...';
  try {
    await contract.methods.vote(id).send({ from: accounts[0] });
    statusEl.textContent = '✅ Vote cast successfully!';
    currentPhase = parseInt(await contract.methods.currentPhase().call());
    await renderContestants();
  } catch (err) {
    statusEl.textContent = '❌ Vote failed: ' + err.message;
  }
}

init();