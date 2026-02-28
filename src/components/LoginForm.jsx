import { useState } from 'react'
import styles from './LoginForm.module.css'

export default function LoginForm({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)

  const validateForm = () => {
    const newErrors = {}

    if (!email) {
      newErrors.email = '请输入邮箱'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = '请输入有效的邮箱地址'
    }

    if (!password) {
      newErrors.password = '请输入密码'
    } else if (password.length < 6) {
      newErrors.password = '密码至少需要6个字符'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsLoading(true)

    try {
      // 模拟登录请求
      await new Promise(resolve => setTimeout(resolve, 1000))

      // 调用父组件传入的登录回调
      if (onLogin) {
        onLogin({ email, password })
      }

      alert('登录成功！')
    } catch (error) {
      alert('登录失败，请重试')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className={styles.container}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <h2 className={styles.title}>用户登录</h2>

        <div className={styles.formGroup}>
          <label htmlFor="email" className={styles.label}>邮箱</label>
          <input
            type="email"
            id="email"
            className={styles.input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="请输入邮箱"
          />
          {errors.email && <span className={styles.error}>{errors.email}</span>}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="password" className={styles.label}>密码</label>
          <input
            type="password"
            id="password"
            className={styles.input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="请输入密码"
          />
          {errors.password && <span className={styles.error}>{errors.password}</span>}
        </div>

        <button
          type="submit"
          className={styles.button}
          disabled={isLoading}
        >
          {isLoading ? '登录中...' : '登录'}
        </button>

        <div className={styles.footer}>
          <a href="#" className={styles.link}>忘记密码？</a>
          <a href="#" className={styles.link}>注册账号</a>
        </div>
      </form>
    </div>
  )
}
