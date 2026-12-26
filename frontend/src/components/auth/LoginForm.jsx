
import { Link } from 'react-router-dom';

function LoginForm({ email, setEmail, password, setPassword, onSubmit, loading = false }) {

    return (
        <form
            onSubmit={onSubmit}
            className="space-y-5"
        >

            {/* Email */}
            <div>
                <label className="mb-2 block text-sm text-slate-300">
                    Email Address
                </label>

                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(evt) => setEmail(evt.target.value)}
                    required
                    disabled={loading}
                    className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500"
                />
            </div>

            {/* Password */}
            <div>
                <label className="mb-2 block text-sm text-slate-300">
                    Password
                </label>

                <input
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(evt) => setPassword(evt.target.value)}
                    required
                    disabled={loading}
                    className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500"
                />
            </div>

            {/* Login Button */}
            <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-blue-600 py-3 font-semibold transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {loading ? 'Logging in...' : 'Login'}
            </button>

            {/* Register Link */}
            <p className="text-center text-sm text-slate-400">
                Don't have an account?{' '}
                <Link
                    to="/register"
                    className="font-semibold text-blue-400 hover:text-blue-300"
                >
                    Register
                </Link>
            </p>

        </form>
    );
};

export default LoginForm;