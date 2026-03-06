export interface UserInterface {
   id?: string; // Es opcional al crearlo porque json-server lo genera
  nombre: string;
  apellidos: string;
  email: string;
  password?: string;
  role: 'admin' | 'student';
  cursosInscritos: string[];
}