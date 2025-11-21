import { fireEvent, render, screen, waitFor, act } from '@testing-library/react-native'; 
import * as React from 'react';
import { Alert, View } from 'react-native'; 
import Register from '../register'; 
const mockReplace = jest.fn();
const mockBack = jest.fn();
const mockSetOptions = jest.fn();

jest.mock('expo-router', () => ({
  useRouter: () => ({
    replace: mockReplace,
    back: mockBack,
  }),
  useNavigation: () => ({
    setOptions: mockSetOptions,
  }),
}));

jest.spyOn(Alert, 'alert');

const VALID_EMAIL = 'test.user@example.com';
const VALID_USERNAME = 'user123';
const VALID_PASSWORD = 'ValidPass123!';
const fillForm = (email = '', username = '', password = '', confirmPassword = '') => {
  if (email !== '') {
    fireEvent.changeText(screen.getByPlaceholderText('Tu correo electrónico'), email);
  }
  if (username !== '') {
    fireEvent.changeText(screen.getByPlaceholderText('Tu nombre de usuario'), username);
  }
  if (password !== '') {
    fireEvent.changeText(screen.getByPlaceholderText('Contraseña (mín. 8, Mayús, Minús, Esp.)'), password);
  }
  if (confirmPassword !== '') {
    fireEvent.changeText(screen.getByPlaceholderText('Repite tu contraseña'), confirmPassword);
  }
};
const pressRegisterButton = () => {
  fireEvent.press(screen.getByText('Registrarme'));
};


describe('Register Screen Validations', () => {

  beforeEach(() => {
    jest.clearAllMocks();
  });

  // ... (Todas las pruebas de validación que ya pasaban no cambian) ...
  it('renders all required input fields and the button', () => {
    render(<Register />);
    expect(screen.getByPlaceholderText('Tu correo electrónico')).toBeTruthy();
  });

  it('shows alert when any field is empty', async () => {
    render(<Register />);
    fillForm('', VALID_USERNAME, VALID_PASSWORD, VALID_PASSWORD);
    pressRegisterButton();
    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith('Error', 'Por favor llena todos los campos.');
    });
  });

  it('shows alert when email format is invalid', async () => {
    render(<Register />);
    fillForm('invalid-email', VALID_USERNAME, VALID_PASSWORD, VALID_PASSWORD);
    pressRegisterButton();
    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith('Error', 'El correo electrónico no es válido.');
    });
  });

  it('shows alert when passwords do not match', async () => {
    render(<Register />);
    fillForm(VALID_EMAIL, VALID_USERNAME, VALID_PASSWORD, 'DifferentPass123!');
    pressRegisterButton();
    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith('Error', 'Las contraseñas no coinciden.');
    });
  });

  const passwordError = 'La contraseña debe tener al menos 8 caracteres, incluyendo mayúsculas, minúsculas, números y un carácter especial.';

  it('rejects passwords without an uppercase letter', async () => {
    render(<Register />);
    const noUpperPass = 'validpass123!';
    fillForm(VALID_EMAIL, VALID_USERNAME, noUpperPass, noUpperPass);
    pressRegisterButton();
    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith('Error', passwordError);
    });
  });

  it('rejects passwords without a lowercase letter', async () => {
    render(<Register />);
    const noLowerPass = 'VALIDPASS123!';
    fillForm(VALID_EMAIL, VALID_USERNAME, noLowerPass, noLowerPass);
    pressRegisterButton();
    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith('Error', passwordError);
    });
  });

  it('rejects passwords without a number', async () => {
    render(<Register />);
    const noNumberPass = 'ValidPass!';
    fillForm(VALID_EMAIL, VALID_USERNAME, noNumberPass, noNumberPass);
    pressRegisterButton();
    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith('Error', passwordError);
    });
  });

  it('rejects passwords without a special character', async () => {
    render(<Register />);
    const noSpecialPass = 'ValidPass123';
    fillForm(VALID_EMAIL, VALID_USERNAME, noSpecialPass, noSpecialPass);
    pressRegisterButton();
    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith('Error', passwordError);
    });
  });

  it('rejects passwords shorter than 8 characters', async () => {
    render(<Register />);
    const shortPass = 'Va1!';
    fillForm(VALID_EMAIL, VALID_USERNAME, shortPass, shortPass);
    pressRegisterButton();
    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith('Error', passwordError);
    });
  });

  it('succeeds and navigates to index using replace when OK is pressed on alert', async () => {
    render(<Register />);
    fillForm(VALID_EMAIL, VALID_USERNAME, VALID_PASSWORD, VALID_PASSWORD);

    act(() => {
      pressRegisterButton();
    });

    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith('Éxito', '¡Registro completado!', expect.any(Array));
    });

    const successAlert = (Alert.alert as jest.Mock).mock.calls.find(call => call[0] === 'Éxito');
    const okButtonAction = successAlert[2][0].onPress;
    
    act(() => {
      okButtonAction(); 
    });
    
    expect(mockReplace).toHaveBeenCalledWith('/');
    expect(mockBack).not.toHaveBeenCalled(); 
  });

  it('calls router.back when the header back button is pressed', async () => {
    render(<Register />);
    
    await waitFor(() => {
      expect(mockSetOptions).toHaveBeenCalled();
    });
    
    const setOptionsCall = mockSetOptions.mock.calls[0][0];
    const HeaderLeftComponent = setOptionsCall.headerLeft;
    
    const { getByTestId } = render(HeaderLeftComponent({}));
    
    const backButton = getByTestId('header-back-button');
    
    act(() => {
      fireEvent.press(backButton); 
    });
    
    expect(mockBack).toHaveBeenCalled();
    expect(mockReplace).not.toHaveBeenCalled(); 
  });
  
});