import { useSearchParams } from 'react-router'

export default function About() {
  const [searchParams1, setSearchParams1] = useSearchParams();
  console.log(searchParams1);

  const changeColor = (ev) => {
    searchParams1.set('color', ev.target.value);
    setSearchParams1(searchParams1)
  }

  return (
    <div>
      <h1 style={{ color: searchParams1.get('color') }}>About</h1>
      <input type="color" onChange={changeColor} />
    </div>
  )
}
