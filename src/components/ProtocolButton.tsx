import type { ButtonHTMLAttributes } from 'react'

interface ProtocolButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'primary' | 'ghost'
}

export function ProtocolButton({ variant = 'default', className = '', ...props }: ProtocolButtonProps) {
  const variantClass =
    variant === 'primary' ? ' protocol-button--primary' : variant === 'ghost' ? ' protocol-button--ghost' : ''
  return <button className={`protocol-button${variantClass} ${className}`} {...props} />
}
