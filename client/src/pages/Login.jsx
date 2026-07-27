import MainLayout from "@/components/layout/MainLayout";

const Login = () => {
  return (
    <MainLayout>
      <section className="flex min-h-[80vh] items-center justify-center">
        <form className="w-full max-w-md rounded-lg border p-6">
          <h1 className="mb-6 text-center text-3xl font-bold">
            Login
          </h1>

          <div className="mb-4">
            <label htmlFor="email" className="mb-2 block">
              Email
            </label>

            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-md border p-2"
            />
          </div>

          <div className="mb-6">
            <label htmlFor="password" className="mb-2 block">
              Password
            </label>

            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              className="w-full rounded-md border p-2"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-md bg-black py-2 text-white"
          >
            Login
          </button>
        </form>
      </section>
    </MainLayout>
  );
};

export default Login;