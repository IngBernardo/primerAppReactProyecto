import * as React from 'react';
import { render, fireEvent, waitFor, screen } from '@testing-library/react-native';
import { Alert } from 'react-native';
import Index from '../index';


//Mock para router.push

const mockPush = jest.fn();
jest.mock('expo-router', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}));

// Mock the Alert
jest.spyOn(Alert, 'alert');

describe('Index (Login Screen)', () => {
    it('renders correctly', () => {
      render(<Index />);
      expect(screen.getByPlaceholderText('Correo electrónico')).toBeTruthy(); 
      expect(screen.getByPlaceholderText('Contraseña')).toBeTruthy();         
      expect(screen.getByText('Iniciar sesión')).toBeTruthy();                 
      expect(screen.getByTestId('icon-image')).toBeTruthy();                  
    });
  
  });

  //Aqui puse las Pruebas de las alertas basicas

    it('shows alert when fields are empty', async () => {
    render(<Index />);
    const button = screen.getByText('Iniciar sesión');

    fireEvent.press(button);

    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith('Error', 'Por favor llena todos los campos');
    });
  });

  it('shows alert when only email is empty', async () => {
    render(<Index />);
    const passwordInput = screen.getByPlaceholderText('Contraseña');
    const button = screen.getByText('Iniciar sesión');

    fireEvent.changeText(passwordInput, 'ValidPass123!');
    fireEvent.press(button);

    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith('Error', 'Por favor llena todos los campos');
    });
  });

  //Aqui puse las pruebas de Email

  it('shows alert when only password is empty', async () => {
    render(<Index />);
    const emailInput = screen.getByPlaceholderText('Correo electrónico');
    const button = screen.getByText('Iniciar sesión');

    fireEvent.changeText(emailInput, 'test@example.com');
    fireEvent.press(button);

    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith('Error', 'Por favor llena todos los campos');
    });
  });

    it('accepts valid email formats', async () => {
    render(<Index />);
    const emailInput = screen.getByPlaceholderText('Correo electrónico');
    const passwordInput = screen.getByPlaceholderText('Contraseña');
    const button = screen.getByText('Iniciar sesión');

    fireEvent.changeText(emailInput, 'test@example.com');
    fireEvent.changeText(passwordInput, 'ValidPass123!');
    fireEvent.press(button);

    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith('Inicio de sesión exitoso', 'Bienvenido test@example.com');
    });
  });

  it('rejects invalid email formats', async () => {
    render(<Index />);
    const emailInput = screen.getByPlaceholderText('Correo electrónico');
    const passwordInput = screen.getByPlaceholderText('Contraseña');
    const button = screen.getByText('Iniciar sesión');

    fireEvent.changeText(emailInput, 'invalid-email');
    fireEvent.changeText(passwordInput, 'ValidPass123!');
    fireEvent.press(button);

    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith('Error', 'El correo no es válido');
    });
  });

  //Aqui puse las pruebas de Password

    it('accepts valid passwords', async () => {
    render(<Index />);
    const emailInput = screen.getByPlaceholderText('Correo electrónico');
    const passwordInput = screen.getByPlaceholderText('Contraseña');
    const button = screen.getByText('Iniciar sesión');

    fireEvent.changeText(emailInput, 'test@example.com');
    fireEvent.changeText(passwordInput, 'ValidPass123!');
    fireEvent.press(button);

    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith('Inicio de sesión exitoso', 'Bienvenido test@example.com');
    });
  });

  it('rejects passwords without uppercase', async () => {
    render(<Index />);
    const emailInput = screen.getByPlaceholderText('Correo electrónico');
    const passwordInput = screen.getByPlaceholderText('Contraseña');
    const button = screen.getByText('Iniciar sesión');

    fireEvent.changeText(emailInput, 'test@example.com');
    fireEvent.changeText(passwordInput, 'invalidpass123!');
    fireEvent.press(button);

    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith(
        'Error',
        'La contraseña debe tener al menos 8 caracteres, mayúsculas, minúsculas y un carácter especial'
      );
    });
  });

  it('rejects passwords without lowercase', async () => {
    render(<Index />);
    const emailInput = screen.getByPlaceholderText('Correo electrónico');
    const passwordInput = screen.getByPlaceholderText('Contraseña');
    const button = screen.getByText('Iniciar sesión');

    fireEvent.changeText(emailInput, 'test@example.com');
    fireEvent.changeText(passwordInput, 'INVALIDPASS123!');
    fireEvent.press(button);

    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith(
        'Error',
        'La contraseña debe tener al menos 8 caracteres, mayúsculas, minúsculas y un carácter especial'
      );
    });
  });

  it('rejects passwords without special characters', async () => {
    render(<Index />);
    const emailInput = screen.getByPlaceholderText('Correo electrónico');
    const passwordInput = screen.getByPlaceholderText('Contraseña');
    const button = screen.getByText('Iniciar sesión');

    fireEvent.changeText(emailInput, 'test@example.com');
    fireEvent.changeText(passwordInput, 'InValidPass123');
    fireEvent.press(button);

    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith(
        'Error',
        'La contraseña debe tener al menos 8 caracteres, mayúsculas, minúsculas y un carácter especial'
      );
    });
  });

  it('rejects passwords shorter than 8 characters', async () => {
    render(<Index />);
    const emailInput = screen.getByPlaceholderText('Correo electrónico');
    const passwordInput = screen.getByPlaceholderText('Contraseña');
    const button = screen.getByText('Iniciar sesión');

    fireEvent.changeText(emailInput, 'test@example.com');
    fireEvent.changeText(passwordInput, 'InVa1!');
    fireEvent.press(button);

    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith(
        'Error',
        'La contraseña debe tener al menos 8 caracteres, mayúsculas, minúsculas y un carácter especial'
      );
    });
  });

  it('rejects passwords with only numbers and special characters', async () => {
    render(<Index />);
    const emailInput = screen.getByPlaceholderText('Correo electrónico');
    const passwordInput = screen.getByPlaceholderText('Contraseña');
    const button = screen.getByText('Iniciar sesión');

    fireEvent.changeText(emailInput, 'test@example.com');
    fireEvent.changeText(passwordInput, '1234567!');
    fireEvent.press(button);

    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith(
        'Error',
        'La contraseña debe tener al menos 8 caracteres, mayúsculas, minúsculas y un carácter especial'

  
      );
    });
  });
    it('has secure text entry for password field', () => {
    render(<Index />);
    const passwordInput = screen.getByPlaceholderText('Contraseña');
    expect(passwordInput.props.secureTextEntry).toBe(true);
  });

  it('has correct keyboard type for email field', () => {
    render(<Index />);
    const emailInput = screen.getByPlaceholderText('Correo electrónico');
    expect(emailInput.props.keyboardType).toBe('email-address');
  });

  it('navigartes to register screen on register button press', async () => {
    const { getByText } = render(<Index />);
    const registerButton = getByText('Registro');

    fireEvent.press(registerButton);

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith({
        pathname: './register'
      });
    });
  });

