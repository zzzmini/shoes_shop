// src/pages/Detail/SizeGuide.tsx
function SizeGuide() {
  return (
    <table className="w-full text-center text-sm">
      <thead>
        <tr className="border-b">
          <th className="py-2">KR(mm)</th>
          <th>US</th>
          <th>EU</th>
        </tr>
      </thead>
      <tbody>
        <tr className="border-b">
          <td className="py-2">250</td>
          <td>7</td>
          <td>40</td>
        </tr>
        <tr className="border-b">
          <td className="py-2">260</td>
          <td>8</td>
          <td>41</td>
        </tr>
        <tr className="border-b">
          <td className="py-2">270</td>
          <td>9</td>
          <td>42.5</td>
        </tr>
        <tr>
          <td className="py-2">280</td>
          <td>10</td>
          <td>44</td>
        </tr>
      </tbody>
    </table>
  )
}

export default SizeGuide