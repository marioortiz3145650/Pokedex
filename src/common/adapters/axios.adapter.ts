import axios, {AxiosInstance} from 'axios';
import { HttpAdapter } from '../interface/http-adapter.interface';
import { BadRequestException, Injectable } from '@nestjs/common';

@Injectable()
export class AxiosAdapter implements HttpAdapter {
    private axios: AxiosInstance = axios;
    async get<T>(url: string): Promise<T> {
        try {
            const { data } = await this.axios.get<T>(url);
            return data;
        } catch (error){
            throw new error('esto es un error mire el log');
        }
    }
}