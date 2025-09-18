import Stats from 'stats.js';

export const createStats = (id = 'stats') => {

    const stats = new Stats();

    stats.dom.style.position = 'fixed';
    stats.dom.style.top = '20px';
    stats.dom.style.left = '20px';

    stats.setMode(0);

    document.getElementById(id).appendChild(stats.dom);

    return stats;
}
