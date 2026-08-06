    const envelope = 
    document.getElementById('envelope');
    const openButton = 
    document.getElementById('open-btn');
    const closeButton = 
    document.getElementById('close-btn');
   
    openButton.addEventListener('click', () 
    => {
        envelope.classList.add('open');
    });
    closeButton.addEventListener('click', () 
    => {
        envelope.classList.remove('open');
    });