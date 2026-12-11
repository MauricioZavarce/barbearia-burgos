
      (function () {
        /* ---- Horários: destaque do dia e aberto/fechado (horário de São Paulo) ---- */
        var HOURS = { 0: null, 1: [10, 18], 2: [10, 20], 3: [10, 20], 4: [10, 20], 5: [10, 20], 6: [8, 18] };
        function fmt(h) { return h + "h"; }
        try {
          var now = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Sao_Paulo" }));
          var day = now.getDay();
          var rows = document.querySelectorAll("table.hours tr");
          rows.forEach(function (r) {
            if (parseInt(r.getAttribute("data-day"), 10) === day) r.classList.add("today");
          });
          var today = HOURS[day];
          var open = false, text, hoursText;
          if (today) {
            var cur = now.getHours() + now.getMinutes() / 60;
            open = cur >= today[0] && cur < today[1];
            hoursText = "hoje das " + fmt(today[0]) + " às " + fmt(today[1]);
            text = open ? "Aberto agora" : "Fechado no momento";
          } else {
            hoursText = "fechado aos domingos";
            text = "Fechado hoje (domingo)";
          }
          [["statusDot", "statusText", "statusHours"], ["statusDot2", "statusText2", null]].forEach(function (ids) {
            var dot = document.getElementById(ids[0]);
            var txt = document.getElementById(ids[1]);
            if (dot) dot.className = "status-dot " + (open ? "open" : "closed");
            if (txt) txt.textContent = text;
            if (ids[2]) {
              var h = document.getElementById(ids[2]);
              if (h) h.textContent = hoursText;
            }
          });
        } catch (e) { /* mantém o texto genérico */ }

        /* ---- Mapa interativo com fallback estático ---- */
        var place = {
          label: "Barbearia Burgos",
          address: "Praça Miguel Ortega, 366",
          locality: "Taboão da Serra",
          region: "SP",
          country: "BR",
          lat: -23.60385045,
          lng: -46.76408316
        };
        function showFallback() {
          var m = document.getElementById("map");
          var f = document.getElementById("mapFallback");
          if (m) m.style.display = "none";
          if (f) f.style.display = "block";
        }
        try {
          if (window.MapHelpers) {
            MapHelpers.mountMap(document.getElementById("map"), { places: [place], baseStyle: "light" }, showFallback);
          } else {
            showFallback();
          }
        } catch (e) { showFallback(); }
      })();
    