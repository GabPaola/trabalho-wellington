export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6">
          Bem-vindo
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Faça login para acessar o sistema
        </p>

        <form className="space-y-4">
          <input
            type="email"
            placeholder="Digite seu e-mail"
            className="w-full border rounded-xl px-4 py-3"
          />

          <input
            type="password"
            placeholder="Digite sua senha"
            className="w-full border rounded-xl px-4 py-3"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700"
          >
            Entrar
          </button>
        </form>

        <p className="text-center mt-6 text-gray-600">
          Não possui conta?{" "}
          <a
            href="/cadastro"
            className="text-blue-600 font-semibold hover:underline"
          >
            Inscreva-se
          </a>
        </p>
      </div>
    </div>
  );
}
