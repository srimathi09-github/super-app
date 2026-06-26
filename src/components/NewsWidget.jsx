function NewsWidget() {
  return (
    <div className="w-[355px] h-[455px] bg-white rounded-[18px] overflow-hidden flex flex-col shadow-lg  justify-end">

      {/* Image */}

      <div className="relative">

        <img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200"
          alt="Everest"
          className="w-full h-[170px] object-cover"
        />

        {/* Black Overlay */}

        <div className="absolute bottom-0 left-0 right-0 bg-black/60 px-4 py-3">

          <h2 className="text-white text-[16px] font-semibold leading-5">
            Want to climb Mount Everest?
          </h2>

        </div>

      </div>

      {/* Description */}

      <div
        className="
        flex-1
        overflow-y-auto
        p-4
        text-[11px]
        text-[#222]
        leading-[20px]
        "
      >
        In the years since human beings first reached the summit of Mount
        Everest in 1953, climbing the world's highest mountain has changed
        dramatically.

        <br />
        <br />

        Today hundreds of mountaineers manage the feat every year thanks to
        improvements in knowledge, technology and infrastructure.

        <br />
        <br />

        Commercial guided expeditions provide a reliable route to the summit,
        making the climb safer for experienced adventurers while preserving
        the thrill of reaching the world's highest peak.

        <br />
        <br />

        Weather, altitude and preparation still make Everest one of the most
        demanding climbs on Earth. Proper equipment, fitness and experienced
        guides are essential for a successful expedition.

        <br />
        <br />

        The mountain continues to inspire thousands of climbers every year,
        combining breathtaking scenery with one of the greatest challenges in
        adventure sports.
      </div>

    </div>
  );
}

export default NewsWidget;