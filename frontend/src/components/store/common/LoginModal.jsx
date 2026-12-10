import { useForm } from "react-hook-form";
import { useAuth } from "../../../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const LoginModal = ({ isOpen, onClose, openRegister }) => {
  const { register, handleSubmit, formState: { errors: formErrors } } = useForm();

  const { login, loginErrors, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  const onSubmit = handleSubmit((data) => {
    login(data);
  });

  useEffect(() => {
    console.log("LoginModal effect -> user:", user);

    if (!isAuthenticated || !user) return;
    onClose();
    if (user.role === "employee") {
      navigate("/dashboard");
    } else {
      navigate("/");
    }
  }, [isAuthenticated, user]);

  if (!isOpen) return <></>;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-[90%] max-w-md p-8 relative animate-fadeIn">

        <button
          onClick={onClose}
          className="cursor-pointer absolute top-4 right-4 text-gray-500 hover:text-[#9C7696]"
        >
          ✕
        </button>

        <h2 className="text-3xl font-semibold text-[#9C7696] mb-6 text-center">
          Iniciar sesión
        </h2>

        {loginErrors.length > 0 && (
          <div className="bg-red-500 text-white text-center p-2 mb-4 rounded-md">
            {loginErrors[0]}
          </div>
        )}

        <form onSubmit={onSubmit} className="flex flex-col gap-4">

          <div>
            <label className="text-sm font-medium text-gray-600 block mb-1">
              Correo electrónico
            </label>
            <input
              type="email"
              {...register("email", { required: true })}
              className="w-full border border-gray-300 rounded-lg px-4 py-2"
            />
            {formErrors.email && (
              <p className="text-red-500 text-sm">El email es obligatorio</p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600 block mb-1">
              Contraseña
            </label>
            <input
              type="password"
              {...register("password", { required: true })}
              className="w-full border border-gray-300 rounded-lg px-4 py-2"
            />
            {formErrors.password && (
              <p className="text-red-500 text-sm">La contraseña es obligatoria</p>
            )}
          </div>

          <button
            type="submit"
            className="cursor-pointer mt-2 bg-[#9C7696] text-white rounded-lg py-2 font-semibold hover:bg-[#865d7f]"
          >
            Entrar
          </button>
        </form>

        <p className="text-sm text-gray-500 text-center mt-6">
          ¿No tienes cuenta?{" "}
          <button
            onClick={() => {
              onClose();
              openRegister();
            }}
            className="cursor-pointer text-[#9C7696] font-medium hover:underline"
          >
            Regístrate aquí
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginModal;