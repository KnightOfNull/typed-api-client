// src/index.ts
import axios from 'axios'
import { z } from 'zod'

export interface ApiResponse<T> {
    success: boolean, 
    data: T | null,
    error: string | null
}

export const fetchApi = async <T>(url: string, schema: z.ZodType<T>): Promise<ApiResponse<T>> => {
    try {
        const response = await axios.get(url)
        const result = schema.safeParse(response.data)

        if(!result.success) {
            return {
                success: false,
                data: null,
                error: 'Data validation failed'
            }
        }

        return {
            success: true, 
            data: result.data,
            error: null
        }

    } catch (error) {
        if(error instanceof Error) {
            return {
              success: false,
              data: null,
              error: error.message,
            };
        }
        return {
            success: false,
            data: null,
            error: 'Unknown error occured'
        }
    }
}

