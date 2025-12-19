function toggleApp(windowId) {
    const appWindow = document.getElementById(windowId);
    if (appWindow.classList.contains('hidden')) {
        appWindow.classList.remove('hidden');
    } else {
        appWindow.classList.add('hidden');
    }
}

// Optional: Make the window draggable
let win = document.getElementById('word-window');
// You can add a dragging library like Draggabilly here later!