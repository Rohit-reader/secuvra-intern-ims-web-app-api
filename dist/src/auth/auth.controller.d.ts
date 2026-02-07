import { AuthService } from './auth.service';
import { AuthPayloadDto } from './dto/auth.dto';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    login(signInDto: AuthPayloadDto): Promise<{
        access_token: string;
        user: {
            id: any;
            name: any;
            role: any;
        };
    }>;
    getProfile(req: any): any;
}
