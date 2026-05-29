export function List() {
  return (
    <>
    <div>
      <h1>Lista de Compras</h1>
      <img src="https://cdn-icons-png.flaticon.com/512/263/263142.png" alt="shopping list"  className= "image" />
      <ul className="list" onClick={() => alert('Item clicado!')}>
        <li>Leite</li>
        <li>Pão</li>
        <li>Ovos</li>
        <li>Frutas</li>
        <li>Verduras</li>
        <li>Carne</li>
      </ul>
    </div>
    </>
  )
}