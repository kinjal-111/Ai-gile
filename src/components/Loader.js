const loaderId = 'global-loader-overlay';

export const loader = {
    show() {
        if (document.getElementById(loaderId)) return;
        const overlay = document.createElement('div');
        overlay.id = loaderId;
        overlay.style.position = 'fixed';
        overlay.style.top = 0;
        overlay.style.left = 0;
        overlay.style.width = '100vw';
        overlay.style.height = '100vh';
        overlay.style.background = 'rgba(0,0,0,0.18)';
        overlay.style.display = 'flex';
        overlay.style.alignItems = 'center';
        overlay.style.justifyContent = 'center';
        overlay.style.zIndex = 9999;
        overlay.innerHTML = `
            <div style="
                border: 8px solid #f3f3f3;
                border-top: 8px solid #005C3E;
                border-radius: 50%;
                width: 60px;
                height: 60px;
                animation: spin 1s linear infinite;
            "></div>
            <style>
                @keyframes spin {
                    0% { transform: rotate(0deg);}
                    100% { transform: rotate(360deg);}
                }
            </style>
        `;
        document.body.appendChild(overlay);
    },
    hide() {
        const overlay = document.getElementById(loaderId);
        if (overlay) overlay.remove();
    }
};
