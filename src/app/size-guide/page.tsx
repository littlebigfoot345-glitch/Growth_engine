export default function SizeGuidePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <p className="text-xs tracking-[0.2em] uppercase text-[#c6a46a]">Fit</p>
      <h1 className="mt-2 font-serif text-5xl">Size Guide</h1>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-[#f6efe6]/75">
        Measure in inches, without a padded bra. Band is the underbust. Cup is the fullest bust minus the band.
      </p>

      <section className="mt-10">
        <h2 className="font-serif text-3xl">Bra bands & cups</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 text-[#e8d5b5]">
              <tr>
                <th className="px-4 py-3">Band</th>
                <th className="px-4 py-3">Underbust</th>
                <th className="px-4 py-3">Cup</th>
                <th className="px-4 py-3">Bust − band</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["30", "28–30", "A", "1 in"],
                ["32", "30–32", "B", "2 in"],
                ["34", "32–34", "C", "3 in"],
                ["36", "34–36", "D", "4 in"],
                ["38", "36–38", "DD", "5 in"],
                ["40", "38–40", "DDD", "6 in"],
                ["42", "40–42", "", ""],
              ].map((row) => (
                <tr key={row[0]} className="border-t border-white/10">
                  {row.map((cell) => (
                    <td key={cell} className="px-4 py-3">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-3xl">Sister sizing</h2>
        <p className="mt-3 text-sm leading-7 text-[#f6efe6]/75">
          Cup volume stays the same when you move a band size and the opposite cup: 32D, 34C, and 36B are sister sizes.
          If the band rides up, go down a band and up a cup. If the cups gap, go down a cup.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-3xl">Panties, bralettes & bodysuits</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 text-[#e8d5b5]">
              <tr>
                <th className="px-4 py-3">Size</th>
                <th className="px-4 py-3">Waist</th>
                <th className="px-4 py-3">Hip</th>
                <th className="px-4 py-3">US dress</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["XS", "24–26", "34–36", "0–2"],
                ["S", "26–28", "36–38", "4–6"],
                ["M", "28–30", "38–40", "8–10"],
                ["L", "30–33", "40–43", "12–14"],
                ["XL", "33–36", "43–46", "16–18"],
                ["2XL", "36–40", "46–50", "20–22"],
                ["3XL", "40–44", "50–54", "24–26"],
              ].map((row) => (
                <tr key={row[0]} className="border-t border-white/10">
                  {row.map((cell) => (
                    <td key={cell} className="px-4 py-3">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
