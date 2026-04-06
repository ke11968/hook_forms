import './App.css';
import { useForm } from 'react-hook-form';

function App() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <div className="App">
      <form className="form" onSubmit={handleSubmit(onSubmit)}>
        <h1>Регистрация</h1>

        <label>name</label>
        <input
          type="text"
          {...register('name', { required: 'Name обязателен' })}
        />
        {errors.name && <p className="error">{errors.name.message}</p>}

        <label>email</label>
        <input
          type="email"
          {...register('email', { required: 'Email обязателен' })}
        />
        {errors.email && <p className="error">{errors.email.message}</p>}

        <label>password</label>
        <input
          type="password"
          {...register('password', {
            required: 'Password обязателен',
            minLength: {
              value: 6,
              message: 'Минимум 6 символов',
            },
          })}
        />
        {errors.password && <p className="error">{errors.password.message}</p>}

        <button type="submit">Отправить</button>
      </form>
    </div>
  );
}

export default App;
