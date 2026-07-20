function Header({ leftSlot, centerSlot = null, righSlot }) {
  return (
    <header className="flex flex-row items-center justify-between p-5">
      <div>{leftSlot}</div>
      <div>{centerSlot}</div>
      <div>{righSlot}</div>
    </header>
  );
}

export default Header;
