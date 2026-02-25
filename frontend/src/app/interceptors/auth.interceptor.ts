import { HttpInterceptorFn } from "@angular/common/http";

export const authInterceptor: HttpInterceptorFn = (req, next) => {
    const token = localStorage.getItem('accessToken');
    console.log(token)

    if (token) {
        const authReq = req.clone({
            setHeaders: {
                Authorization: `Bearer ${token}`
            }
        });
        console.log('✅ Header Authorization añadido');  // Debug
        return next(authReq)
    }
    console.log('✅ Header Authorization no añadido');  // Debug
    return next(req)
}