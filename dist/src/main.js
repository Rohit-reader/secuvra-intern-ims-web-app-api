"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const helmet_1 = __importDefault(require("helmet"));
const common_1 = require("@nestjs/common");
const error_interceptor_1 = require("./common/interceptors/error.interceptor");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.use((0, helmet_1.default)());
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    app.useGlobalInterceptors(new error_interceptor_1.GlobalErrorInterceptor());
    app.enableCors({
        origin: [
            'http://localhost:3000',
            'https://turbidly-uncombined-almeta.ngrok-free.dev',
            /\.ngrok-free\.dev$/,
        ],
        methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
        credentials: true,
    });
    await app.listen(3001, '0.0.0.0');
    console.log(`Server is running on: ${await app.getUrl()}`);
}
bootstrap();
//# sourceMappingURL=main.js.map