const SolarMath = {
  toRad: d => (d * Math.PI) / 180,
  toDeg: r => (r * 180) / Math.PI,

  getBearing(lat1, lon1, lat2, lon2) {
    const phi1 = this.toRad(lat1);
    const phi2 = this.toRad(lat2);
    const dLon = this.toRad(lon2 - lon1);
    const y = Math.sin(dLon) * Math.cos(phi2);
    const x = Math.cos(phi1) * Math.sin(phi2) - Math.sin(phi1) * Math.cos(phi2) * Math.cos(dLon);
    return Math.round((this.toDeg(Math.atan2(y, x)) + 360) % 360);
  },

  calcSunTime(date, lat, lon, zenith, isRise) {
    const start = new Date(date.getFullYear(), 0, 0);
    const dayOfYear = Math.floor((date - start) / 86400000);
    const lngHour = lon / 15;
    const t = dayOfYear + ((isRise ? 6 : 18) - lngHour) / 24;

    const M = 0.9856 * t - 3.289;
    let L = M + 1.916 * Math.sin(this.toRad(M)) + 0.020 * Math.sin(this.toRad(2 * M)) + 282.634;
    L = (L + 360) % 360;

    let RA = this.toDeg(Math.atan(0.91764 * Math.tan(this.toRad(L))));
    RA = (RA + 360) % 360;
    RA += Math.floor(L / 90) * 90 - Math.floor(RA / 90) * 90;
    RA /= 15;

    const sinDec = 0.39782 * Math.sin(this.toRad(L));
    const cosDec = Math.cos(Math.asin(sinDec));
    const cosH = (Math.cos(this.toRad(zenith)) - sinDec * Math.sin(this.toRad(lat))) /
                 (cosDec * Math.cos(this.toRad(lat)));

    if (cosH > 1 || cosH < -1) return null;
    const H = (isRise ? 360 - this.toDeg(Math.acos(cosH)) : this.toDeg(Math.acos(cosH))) / 15;
    const T = H + RA - 0.06571 * t - 6.622;
    let UT = (T - lngHour) % 24;
    if (UT < 0) UT += 24;

    const tzOffset = -date.getTimezoneOffset() / 60;
    return (UT + tzOffset + 24) % 24;
  },

  formatHours(decHours) {
    if (decHours === null || isNaN(decHours)) return '--:--';
    const totalMins = Math.round(decHours * 60);
    const h24 = Math.floor(totalMins / 60) % 24;
    const mins = totalMins % 60;
    const ampm = h24 >= 12 ? 'PM' : 'AM';
    const h12 = h24 % 12 || 12;
    return `${String(h12).padStart(2, '0')}:${String(mins).padStart(2, '0')} ${ampm}`;
  },

  calculateAll(date, lat, lon) {
    const sunrise = this.calcSunTime(date, lat, lon, 90.833, true);
    const sunset = this.calcSunTime(date, lat, lon, 90.833, false);
    const alot = this.calcSunTime(date, lat, lon, 106.1, true);
    const fajr = this.calcSunTime(date, lat, lon, 105.0, true);
    const isha = this.calcSunTime(date, lat, lon, 105.0, false);
    const tzeit = this.calcSunTime(date, lat, lon, 98.5, false);

    const dayLength = sunset - sunrise;
    const shaahZmanit = dayLength / 12;
    const chatzot = sunrise + dayLength / 2;
    const sofShema = sunrise + shaahZmanit * 3;
    const minchaGedolah = chatzot + shaahZmanit * 0.5;
    const asr = chatzot + dayLength * 0.28;

    return {
      mizrach: this.getBearing(lat, lon, 31.778, 35.235),
      qibla: this.getBearing(lat, lon, 21.4225, 39.8262),
      zmanim: [
        { name: 'Alot HaShachar (Dawn)', time: this.formatHours(alot) },
        { name: 'Netz HaChamah (Sunrise)', time: this.formatHours(sunrise) },
        { name: 'Sof Zman Kriat Shema (GRA)', time: this.formatHours(sofShema) },
        { name: 'Chatzot (Midday)', time: this.formatHours(chatzot) },
        { name: 'Mincha Gedolah', time: this.formatHours(minchaGedolah) },
        { name: 'Shkiah (Sunset)', time: this.formatHours(sunset) },
        { name: 'Tzeit HaKochavim (Nightfall)', time: this.formatHours(tzeit) }
      ],
      salah: [
        { name: 'Fajr (Dawn)', time: this.formatHours(fajr) },
        { name: 'Shuruq (Sunrise)', time: this.formatHours(sunrise) },
        { name: 'Dhuhr (Midday)', time: this.formatHours(chatzot + 0.05) },
        { name: 'Asr (Afternoon)', time: this.formatHours(asr) },
        { name: 'Maghrib (Sunset)', time: this.formatHours(sunset) },
        { name: 'Isha (Night)', time: this.formatHours(isha) }
      ]
    };
  }
};
