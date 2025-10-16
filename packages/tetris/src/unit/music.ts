
/**
 * Web Audio API 音频播放模块
 * 解决浏览器自动播放限制问题
 */
import store from "../store/index.ts";

// 音频上下文兼容性处理
const AudioContext = (
    window.AudioContext ||
    (window as any).webkitAudioContext ||
    (window as any).mozAudioContext ||
    (window as any).oAudioContext ||
    (window as any).msAudioContext
);

// 检查浏览器是否支持Web Audio API且在HTTP环境下
const hasWebAudioApi = {
    data: !!AudioContext && location.protocol.indexOf('http') !== -1
}
const music = {
    killStart: () => { },
    start: () => { },
    clear: () => { },
    fall: () => { },
    gameover: () => { },
    rotate: () => { },
    move: () => { }
}
const fetchMusic = () => {
    if (!hasWebAudioApi.data) return
    const AudioContextInstance = new AudioContext()

    const req = new XMLHttpRequest();
    req.open('GET', 'resource/music.mp3', true);
    req.responseType = 'arraybuffer';
    req.onload = () => {
        if (req.status === 200) {
            AudioContextInstance.decodeAudioData(req.response).then((audioBuffer) => {
                // 创建source源
                const getSource = () => {
                    const source = AudioContextInstance.createBufferSource();
                    source.buffer = audioBuffer;
                    source.connect(AudioContextInstance.destination);
                    return source
                };

                // music.killStart = () => {
                //     music.start = () => {}
                // };

                music.start = () => {
                    music.killStart();
                    getSource().start(0, 3.7202, 3.6224)
                }

                music.clear = () => { // 消除方块
                    if (!store.getState().music) {
                        return;
                    }
                    getSource().start(0, 0, 0.7675);
                };

                music.fall = () => { // 立即下落
                    if (!store.getState().music) {
                        return;
                    }
                    getSource().start(0, 1.2558, 0.3546);
                };

                music.gameover = () => { // 游戏结束
                    if (!store.getState().music) { 
                        return;
                    }
                    getSource().start(0, 8.1276, 1.1437);
                };

                music.rotate = () => { // 旋转
                    if (!store.getState().music) {
                        return;
                    }
                    getSource().start(0, 2.2471, 0.0807);
                };

                music.move = () => { // 移动
                    if (!store.getState().music) {
                        return;
                    }
                    getSource().start(0, 2.9088, 0.1437);
                };
                // getSource().start(0, 0, 0.7675);
            })
        }
    }
    return req.send();
}

fetchMusic()
export default music
