import type { FormField } from '@/types/abm';
import type { User } from '@/types';

// Tipo extendido para compatibilidad con ABM
type UserWithId = User & { id: string | number };

// Configuración de campos del formulario
export const userFormFields: FormField<UserWithId>[] = [
  {
    key: 'nroDocumento',
    label: 'Nº Documento',
    type: 'text',
    required: true,
    placeholder: '12345678'
  },
  {
    key: 'tipoDoc',
    label: 'Tipo Documento',
    type: 'select',
    required: true,
    options: [
      { label: 'Cédula de Identidad', value: 'CI' },
      { label: 'Documento Nacional', value: 'DNI' },
      { label: 'Pasaporte', value: 'PASAPORTE' },
      { label: 'Otro', value: 'OTRO' }
    ]
  },
  {
    key: 'priNombre',
    label: 'Primer Nombre',
    type: 'text',
    required: true,
    placeholder: 'Juan'
  },
  {
    key: 'segNombre',
    label: 'Segundo Nombre',
    type: 'text',
    placeholder: 'Carlos'
  },
  {
    key: 'priApellido',
    label: 'Primer Apellido',
    type: 'text',
    required: true,
    placeholder: 'Pérez'
  },
  {
    key: 'segApellido',
    label: 'Segundo Apellido',
    type: 'text',
    placeholder: 'García'
  },
  {
    key: 'fecNacimiento',
    label: 'Fecha Nacimiento',
    type: 'date',
    required: true
  },
  {
    key: 'mail',
    label: 'Email',
    type: 'email',
    required: true,
    placeholder: 'usuario@asur.org.uy'
  },
  {
    key: 'calle',
    label: 'Calle',
    type: 'text',
    required: true,
    placeholder: 'Av. 18 de Julio'
  },
  {
    key: 'nroPuerta',
    label: 'Nº Puerta',
    type: 'text',
    required: true,
    placeholder: '1234'
  },
  {
    key: 'nroApartamento',
    label: 'Nº Apartamento',
    type: 'text',
    placeholder: '401'
  },
  {
    key: 'bis',
    label: 'Bis',
    type: 'checkbox'
  },
  {
    key: 'codPostal',
    label: 'Código Postal',
    type: 'text',
    placeholder: '50000'
  },
  {
    key: 'idCiudad',
    label: 'Ciudad',
    type: 'select',
    required: true,
    options: [
      { label: 'Montevideo', value: 1 },
      { label: 'Canelones', value: 2 },
      { label: 'Maldonado', value: 3 }
    ]
  },
  {
    key: 'idPerfil',
    label: 'Perfil',
    type: 'select',
    required: true,
    options: [
      { label: 'Básico', value: 1 },
      { label: 'Avanzado', value: 2 }
    ]
  }
];