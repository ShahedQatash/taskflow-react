function Header({ count }) {
  return (
    <header className="site-header">
      <span className="logo">TaskFlow</span>
      <span>{count} tasks</span>
    </header>
  );
}

export default Header;