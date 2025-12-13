import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { validatePassword } from '../utils/validation'

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [formData, setFormData] = useState({
    username: '',
    contact: '',
    password: '',
    confirmPassword: ''
  })
  const [errors, setErrors] = useState({})

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrors({})

    // Validation
    const newErrors = {}

    if (!formData.username.trim()) {
      newErrors.username = 'Le nom d\'utilisateur est requis'
    }

    if (!formData.contact.trim()) {
      newErrors.contact = 'Le numéro de contact est requis'
    }

    const passwordValidation = validatePassword(formData.password)
    if (!passwordValidation.isValid) {
      newErrors.password = passwordValidation.message
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Les mots de passe ne correspondent pas'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    try {
      // TODO: Implement actual register API call
      console.log('Register attempt:', formData)
      // const response = await authAPI.register(formData)
      // Handle success (redirect to login, etc.)
    } catch (err) {
      setErrors({ general: err.message || 'Erreur lors de l\'inscription' })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-hero section-padding">
      <div className="container-max">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Info */}
            <div className="order-2 lg:order-1">
              <h1 className="text-4xl sm:text-5xl font-bold text-primary mb-4">
                S'inscrire
              </h1>
              <p className="text-xl text-gray-700 dark:text-gray-300 mb-8">
                Lorem Ipsum is simply
              </p>
              <p className="text-gray-600 dark:text-gray-400 mb-2">
                If you already have an account
              </p>
              <p className="mb-8">
                You can{' '}
                <Link to="/login" className="text-primary font-semibold hover:underline">
                  Login here !
                </Link>
              </p>
              <div className="flex justify-center">
                <img 
                  src="/images/connexion image.png" 
                  alt="Register illustration" 
                  className="w-full max-w-md object-contain"
                />
              </div>
            </div>

            {/* Right side - Register Form */}
            <div className="order-1 lg:order-2">
              <div className="card">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                  S'inscrire
                </h2>

                {errors.general && (
                  <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                    <p className="text-red-600 dark:text-red-400 text-sm">{errors.general}</p>
                  </div>
                )}
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <input
                      type="text"
                      placeholder="Create User name"
                      value={formData.username}
                      onChange={(e) => setFormData({...formData, username: e.target.value})}
                      className={`w-full px-6 py-4 rounded-lg bg-purple-50 dark:bg-gray-700 border-none outline-none text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-primary transition-all ${
                        errors.username ? 'ring-2 ring-red-500' : ''
                      }`}
                    />
                    {errors.username && (
                      <p className="text-red-500 text-sm mt-1">{errors.username}</p>
                    )}
                  </div>

                  <div>
                    <input
                      type="text"
                      placeholder="Contact number"
                      value={formData.contact}
                      onChange={(e) => setFormData({...formData, contact: e.target.value})}
                      className={`w-full px-6 py-4 rounded-lg bg-purple-50 dark:bg-gray-700 border-none outline-none text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-primary transition-all ${
                        errors.contact ? 'ring-2 ring-red-500' : ''
                      }`}
                    />
                    {errors.contact && (
                      <p className="text-red-500 text-sm mt-1">{errors.contact}</p>
                    )}
                  </div>
                  
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Password"
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      className={`w-full px-6 py-4 pr-12 rounded-lg bg-purple-50 dark:bg-gray-700 border-none outline-none text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-primary transition-all ${
                        errors.password ? 'ring-2 ring-red-500' : ''
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                    {errors.password && (
                      <p className="text-red-500 text-sm mt-1">{errors.password}</p>
                    )}
                  </div>

                  <div className="relative">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Confirm Password"
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                      className={`w-full px-6 py-4 pr-12 rounded-lg bg-purple-50 dark:bg-gray-700 border-none outline-none text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-primary transition-all ${
                        errors.confirmPassword ? 'ring-2 ring-red-500' : ''
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                    >
                      {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                    {errors.confirmPassword && (
                      <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-primary text-white rounded-lg font-semibold text-lg hover:opacity-90 transition-all shadow-lg hover:shadow-xl"
                  >
                    Register
                  </button>

                  <div className="text-center">
                    <p className="text-gray-600 dark:text-gray-400 mb-4">or continue with</p>
                    <div className="flex justify-center gap-4">
                      <button 
                        type="button" 
                        className="p-3 bg-blue-100 dark:bg-gray-700 rounded-lg hover:bg-blue-200 dark:hover:bg-gray-600 transition-colors flex items-center justify-center"
                        aria-label="Register with Facebook"
                      >
                        <svg className="w-6 h-6" fill="#1877F2" viewBox="0 0 24 24">
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                        </svg>
                      </button>
                      <button 
                        type="button" 
                        className="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors flex items-center justify-center"
                        aria-label="Register with Apple"
                      >
                        <svg className="w-6 h-6" fill="#000000" viewBox="0 0 24 24">
                          <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                        </svg>
                      </button>
                      <button 
                        type="button" 
                        className="p-3 bg-red-100 dark:bg-gray-700 rounded-lg hover:bg-red-200 dark:hover:bg-gray-600 transition-colors flex items-center justify-center"
                        aria-label="Register with Google"
                      >
                        <svg className="w-6 h-6" viewBox="0 0 24 24">
                          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

