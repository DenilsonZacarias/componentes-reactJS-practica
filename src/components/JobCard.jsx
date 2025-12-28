function JobCard({
  logo,
  company,
  datePublished,
  position,
  salary,
  regime,
  detail,
  saved,
  location,
}) {
  const isGoogle = company.toLowerCase() === "google";
  const isAmazon = company.toLowerCase() === "amazon";

  return (
    <div className="flex flex-col p-4 w-full max-w-xs xl:max-w-md bg-white rounded-xl shadow-md border border-gray-100">
      {/* Topo: logo & Status de Salva */}
      <div className="flex flex-row justify-between items-start">
        <div
          className={`w-12 h-12 flex items-center justify-center rounded-full border border-gray-100 overflow-hidden shrink-0 shadow-sm ${
            isAmazon ? "bg-zinc-900" : "bg-white"
          }`}
        >
          {typeof logo === "string" ? (
            /*Comando para imagens*/
            <img
              src={logo}
              alt={company}
              className={`w-full h-full object-cover rounded-full ${
                isGoogle ? "scale-150 p-1" : ""
              }`}
            />
          ) : (
            /*Componentes SVG*/
            <div className="w-full h-full p-2 flex items-center justify-center">
              <div className="w-full h-full text-black">{logo}</div>
            </div>
          )}
        </div>

        <button
          className={`p-1 px-2 rounded-lg border transition-colors flex items-center gap-2 ${
            saved
              ? "text-black border-gray-400 py-2 bg-gray-300"
              : "text-gray-400 border-gray-400 hover:border-gray-300"
          }`}
        >
          <span className="text-xs font-bold">{saved ? "Saved" : "Save"}</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill={saved ? "currentColor" : "none"}
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z"
            />
          </svg>
        </button>
      </div>

      {/* Empresa & Publicacao */}
      <div className="mt-4 flex flex-row gap-2 items-center">
        <span className="text-sm font-bold text-black tracking-tight">
          {company}
        </span>
        <span className="text-[10px] font-bold text-gray-400 uppercase">
          {datePublished}
        </span>
      </div>

      {/* Position */}
      <div className="mt-1">
        <h2 className="text-black text-lg font-bold leading-tight">
          {position}
        </h2>
      </div>

      {/* Details */}
      <div className="mt-3 flex flex-row items-center gap-2">
        <p className="text-[11px] font-semibold text-gray-700 bg-gray-100 rounded-md py-1 px-2">
          {regime}
        </p>
        <p className="text-[11px] font-semibold text-gray-700 bg-gray-100 rounded-md py-1 px-2">
          {detail}
        </p>
      </div>

      {/* Divisória e Rodapé */}
      <div className="mt-5 pt-4 border-t border-gray-300 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-sm font-bold text-gray-900">{salary}</span>
          <span className="text-xs text-gray-500">{location}</span>
        </div>

        {/* Botão Otimizado */}
        <button className="bg-black text-white text-xs font-medium px-4 py-2 rounded-lg border border-black transition-all hover:bg-white hover:text-black hover:font-bold">
          Apply now
        </button>
      </div>
    </div>
  );
}

export default JobCard;
