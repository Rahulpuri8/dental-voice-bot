import Vapi from '@vapi-ai/web';

const vapi = new Vapi('753eaff2-bbc1-49a8-af6b-72b0841f1661');

// Dental
const WORKFLOW_ID = 'b3d93c88-75c3-42fb-bf3b-72dd0f77de0e';

const startButton = document.getElementById('startButton');
const stopButton = document.getElementById('stopButton');
const statusDiv = document.getElementById('status');

startButton.addEventListener('click', () => {
  vapi.start(null, { maxDurationSeconds: 1800 }, null, WORKFLOW_ID); 
  statusDiv.textContent = 'Status: Connecting...';
  startButton.disabled = true;
  stopButton.disabled = false;
});

stopButton.addEventListener('click', () => {
  vapi.stop();
  statusDiv.textContent = 'Status: Stopping...';
  startButton.disabled = false;
  stopButton.disabled = true;
});

vapi.on('call-start', () => {
  console.log('Call started');
  statusDiv.textContent = 'Status: Call in progress';
});

vapi.on('call-end', () => {
  console.log('Call ended');
  statusDiv.textContent = 'Status: Call ended';
  startButton.disabled = false;
  stopButton.disabled = true;
});

vapi.on('message', (message) => {
  if (message.type === 'transcript') {
    console.log(`${message.role}: ${message.transcript}`);
  }
});