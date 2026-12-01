import { Config } from '@remotion/cli/config';

// Saída final: H.264 MP4, alta qualidade, 1920×1080.
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(95);
Config.setCodec('h264');
Config.setCrf(16);
Config.setPixelFormat('yuv420p');
Config.setOverwriteOutput(true);
// Renderização 3D/vidro mais fiel no Chrome headless.
Config.setChromiumOpenGlRenderer('angle');
