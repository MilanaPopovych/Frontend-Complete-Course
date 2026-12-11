// Reusable Component: один компонент кнопки з варіантами через props.
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  active = false,
  className = '',
  ...rest
}) {
  // Dynamic Class Toggle: клас "is-active" додається лише за умови.
  const classes = ['btn', `btn--${variant}`, `btn--${size}`, active && 'is-active', className]
    .filter(Boolean)
    .join(' ');

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
