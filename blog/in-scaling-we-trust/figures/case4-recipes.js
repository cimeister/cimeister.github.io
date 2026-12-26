(window.SL_DATA = window.SL_DATA || {})["case4-recipes"] = {"recipes":["C4","DCLM-Baseline","DCLM-Baseline (QC 10%)","DCLM-Baseline (QC 20%)","DCLM-Baseline (QC 7%, FW2)","DCLM-Baseline (QC 7%, FW3)","DCLM-Baseline (QC FW 10%)","DCLM-Baseline (QC FW 3%)","DCLM-Baseline 25% / Dolma 75%","DCLM-Baseline 50% / Dolma 50%","DCLM-Baseline 75% / Dolma 25%","Dolma1.6++","Dolma1.7","Dolma1.7 (no Flan)","Dolma1.7 (no Reddit)","Dolma1.7 (no code)","Dolma1.7 (no math, code)","Falcon","Falcon+CC","Falcon+CC (QC 10%)","Falcon+CC (QC 20%)","Falcon+CC (QC Orig 10%)","Falcon+CC (QC Tulu 10%)","FineWeb-Edu","FineWeb-Pro"],"cutoffs":["20M","60M","150M","300M"],"target":"1B","metrics":[{"key":"log_ppl_c4","name":"C4 log perplexity","short":"log perplexity","unit":"nats","better":"lower","digits":3,"sizes":["4M","6M","8M","10M","14M","16M","20M","60M","90M","150M","300M","1B"],"n_params":[3744832,6010464,8538240,9900432,14380224,16004560,19101888,57078144,97946640,151898880,319980544,1176832000],"means":[[4.9699,4.5799,4.3439,4.2412,4.0367,3.9866,3.8782,3.4921,3.3065,3.1659,2.957,2.631],[5.1469,4.7689,4.5036,4.4115,4.2169,4.1536,4.1237,3.6606,3.4648,3.3144,3.1075,2.8039],[5.2567,4.8836,4.6238,4.5374,4.3232,4.2734,4.1892,3.7599,3.5785,3.431,3.2359,2.9659],[5.2025,4.8354,4.572,4.4908,4.2853,4.2272,4.1413,3.7181,3.5349,3.3868,3.1905,2.8955],[5.2152,4.8432,4.5733,4.4803,4.2853,4.2361,4.1348,3.7257,3.554,3.4062,3.2153,2.927],[5.3227,4.9446,4.6927,4.5939,4.3918,4.3361,4.2918,3.8393,3.6651,3.5221,3.3365,3.1163],[5.2715,4.9068,4.639,4.5515,4.3515,4.2987,4.2264,3.7893,3.6121,3.4751,3.2868,3.0253],[5.3652,5.0039,4.7495,4.6497,4.454,4.4044,4.3003,3.8964,3.7197,3.5839,3.4132,3.2621],[5.1046,4.705,4.421,4.3485,4.1265,4.0769,4.0204,3.5521,3.363,3.2288,3.0148,2.7093],[5.0895,4.6928,4.4386,4.3532,4.1495,4.0959,4.0427,3.5695,3.3882,3.2435,3.0319,2.7277],[5.103,4.7305,4.4636,4.3789,4.1724,4.1136,4.0818,3.6002,3.4103,3.2686,3.0558,2.7475],[5.0563,4.6533,4.4086,4.3205,4.1264,4.067,4.0023,3.5089,3.3214,3.1829,2.9619,2.643],[5.0726,4.6829,4.4197,4.3589,4.1128,4.0963,4.0315,3.5383,3.3558,3.2172,3.0051,2.703],[5.0883,4.6807,4.4534,4.3406,4.121,4.1002,4.0358,3.5473,3.3589,3.2171,3.0034,2.7017],[5.0979,4.6578,4.4135,4.3641,4.1444,4.0852,4.0296,3.5441,3.3518,3.2146,3.0046,2.7002],[5.0061,4.6117,4.3648,4.2801,4.0752,4.0199,3.9608,3.5136,3.33,3.1931,2.9828,2.6816],[4.9905,4.6183,4.3636,4.2688,4.0687,4.0175,3.9729,3.514,3.3285,3.1917,2.9829,2.6774],[5.0125,4.6089,4.3648,4.2784,4.0795,4.031,3.9624,3.5286,3.3478,3.2071,3.0004,2.6986],[4.9707,4.5995,4.3446,4.2652,4.0642,4.0094,3.9509,3.5037,3.327,3.1911,2.9906,2.683],[5.173,4.8392,4.5529,4.4547,4.2505,4.1985,4.1453,3.6712,3.4877,3.3425,3.1336,2.8268],[5.1146,4.7566,4.4898,4.3965,4.182,4.1315,4.0794,3.6302,3.4332,3.2901,3.0817,2.7733],[5.1228,4.7453,4.4905,4.3989,4.1965,4.1428,4.0977,3.6336,3.4589,3.3077,3.1123,2.7997],[5.0653,4.6759,4.4301,4.34,4.1434,4.096,4.0231,3.5871,3.4264,3.2768,3.0775,2.7774],[5.1659,4.7889,4.5274,4.4426,4.2333,4.1838,4.1116,3.6944,3.5155,3.3754,3.1761,2.8818],[5.1249,4.765,4.4933,4.3995,4.201,4.1522,4.0922,3.6347,3.4633,3.3241,3.1201,2.8171]],"cutoffs":{"20M":{"pred":[2.9199,3.3918,3.2737,3.1798,3.3302,3.4044,3.4572,3.2782,3.1718,3.2877,3.2432,3.3202,3.2621,3.3721,3.5221,3.1927,3.1473,3.2955,3.18,3.2398,3.1099,3.2644,3.3128,3.3122,3.333],"wrong_direct":26,"wrong_law":112,"sd_err":0.1611,"sd_obs":0.155},"60M":{"pred":[2.9869,3.1465,3.2023,3.1566,3.2051,3.3165,3.234,3.3506,3.0043,2.9914,3.0375,2.7881,2.8945,2.9506,2.9273,2.9781,2.9755,3.0062,2.9463,3.0714,3.0927,3.0831,3.056,3.1959,3.0654],"wrong_direct":9,"wrong_law":35,"sd_err":0.0601,"sd_obs":0.155},"150M":{"pred":[2.8803,3.0102,3.1206,3.0712,3.126,3.2398,3.1583,3.2751,2.907,2.9016,2.9361,2.7381,2.7992,2.7891,2.7628,2.8647,2.874,2.8852,2.872,2.9992,2.97,3.0139,2.9912,3.0968,3.0082],"wrong_direct":3,"wrong_law":30,"sd_err":0.056,"sd_obs":0.155},"300M":{"pred":[2.8047,2.9275,3.0477,3.0004,3.044,3.1676,3.1045,3.2207,2.8557,2.8346,2.8829,2.7173,2.7652,2.7491,2.724,2.8078,2.8185,2.8128,2.8145,2.9389,2.9062,2.9252,2.8904,3.0262,2.9489],"wrong_direct":4,"wrong_law":24,"sd_err":0.0466,"sd_obs":0.155}}},{"key":"log_ppl_pile","name":"Pile log perplexity","short":"log perplexity","unit":"nats","better":"lower","digits":3,"sizes":["4M","6M","8M","10M","14M","16M","20M","60M","90M","150M","300M","1B"],"n_params":[3744832,6010464,8538240,9900432,14380224,16004560,19101888,57078144,97946640,151898880,319980544,1176832000],"means":[[6.2051,5.504,5.1131,4.9489,4.6755,4.6129,4.4598,4.2234,3.9707,3.8262,3.4949,3.1676],[5.3787,4.7446,4.3439,4.2162,3.9423,3.8714,3.8061,3.2328,2.995,2.825,2.6123,2.3112],[5.3373,4.6989,4.3418,4.2269,3.9474,3.8828,3.7644,3.256,3.0404,2.8835,2.6867,2.417],[5.3183,4.6786,4.3152,4.2061,3.9389,3.8561,3.7313,3.2233,3.0068,2.8508,2.6491,2.3489],[5.2915,4.6558,4.2821,4.1504,3.8911,3.8298,3.6878,3.2002,2.9936,2.8346,2.6415,2.3419],[5.389,4.7507,4.3853,4.2513,3.9823,3.9097,3.844,3.3111,3.0887,2.9401,2.7378,2.5205],[5.3704,4.7491,4.3535,4.2322,3.9647,3.9042,3.7958,3.2641,3.0586,2.9052,2.7083,2.4276],[5.4462,4.8138,4.4536,4.3231,4.0611,3.9861,3.8466,3.366,3.1576,3.0076,2.8242,2.6677],[5.0715,4.408,4.0188,3.9265,3.6404,3.5802,3.5076,2.9798,2.7774,2.6371,2.425,2.127],[5.1042,4.444,4.0749,3.9622,3.7053,3.642,3.5517,3.0204,2.8182,2.6644,2.4503,2.1511],[5.2042,4.5663,4.173,4.055,3.7807,3.7152,3.6668,3.0873,2.8711,2.7203,2.4968,2.1898],[4.9944,4.3494,4.0085,3.8968,3.6541,3.5812,3.4978,2.9696,2.7739,2.637,2.4325,2.1403],[4.9697,4.3261,3.9693,3.8877,3.5801,3.5632,3.4791,2.9457,2.7508,2.6113,2.4035,2.1164],[4.9976,4.3267,4.0142,3.8754,3.6021,3.5785,3.4873,2.9607,2.7587,2.616,2.4059,2.1184],[4.9932,4.2886,3.9549,3.8817,3.6169,3.5406,3.4661,2.9456,2.7485,2.6087,2.4008,2.1128],[5.259,4.5833,4.2015,4.0866,3.8136,3.7384,3.6531,3.1051,2.8725,2.7189,2.493,2.1834],[5.413,4.7457,4.3572,4.2123,3.9436,3.8683,3.8027,3.2208,2.9776,2.815,2.5821,2.2483],[5.8991,5.1121,4.7127,4.5906,4.305,4.2268,4.2202,3.6802,3.4243,3.1964,2.9384,2.5161],[5.7701,5.0457,4.6517,4.5114,4.2356,4.1599,4.0706,3.4628,3.1863,2.9983,2.7335,2.3673],[5.7885,5.2179,4.7194,4.5812,4.2899,4.2395,4.123,3.4972,3.2311,3.055,2.7747,2.4128],[5.7217,5.1064,4.6572,4.528,4.2235,4.1687,4.0623,3.4631,3.1868,2.9986,2.7279,2.3751],[5.63,4.9239,4.5512,4.4034,4.1291,4.0608,3.9679,3.3765,3.1414,2.964,2.7065,2.3657],[5.4497,4.7062,4.3547,4.2137,3.9668,3.9049,3.7874,3.2514,3.0413,2.8771,2.629,2.2953],[6.0606,5.3491,4.9762,4.8319,4.5445,4.4262,4.3697,3.9117,3.6267,3.4002,3.089,2.7363],[6.1789,5.4879,5.0523,4.8837,4.608,4.5307,4.4905,3.9271,3.7339,3.5069,3.2157,2.8391]],"cutoffs":{"20M":{"pred":[3.6725,3.079,3.0285,2.9961,3.0068,3.0758,3.0783,3.0978,2.842,2.9567,2.941,2.9316,2.9457,2.958,3.014,2.993,3.0614,3.6444,3.4212,3.3606,3.2727,3.3083,3.3223,3.6213,3.6478],"wrong_direct":33,"wrong_law":59,"sd_err":0.1693,"sd_obs":0.2561},"60M":{"pred":[4.0262,2.7203,2.7535,2.7165,2.746,2.8534,2.7534,2.9074,2.5451,2.4848,2.5975,2.3878,2.4844,2.5383,2.4807,2.601,2.6847,3.3662,2.8267,2.8535,2.8808,2.7652,2.6473,3.5533,3.5157],"wrong_direct":26,"wrong_law":25,"sd_err":0.1706,"sd_obs":0.2561},"150M":{"pred":[3.7642,2.5353,2.5861,2.5477,2.5938,2.6721,2.6344,2.7646,2.3917,2.3706,2.4435,2.3072,2.2831,2.2647,2.267,2.3961,2.4977,3.0599,2.5939,2.6344,2.63,2.612,2.5422,3.241,3.4111],"wrong_direct":19,"wrong_law":15,"sd_err":0.1376,"sd_obs":0.2561},"300M":{"pred":[3.5767,2.4405,2.5109,2.4723,2.4899,2.6045,2.5462,2.6606,2.317,2.2955,2.3686,2.271,2.2389,2.2214,2.221,2.3389,2.4268,2.8334,2.5072,2.587,2.5405,2.5227,2.4646,3.0082,3.1941],"wrong_direct":12,"wrong_law":12,"sd_err":0.0888,"sd_obs":0.2561}}},{"key":"one_minus_accuracy_macro","name":"Average accuracy","short":"accuracy","unit":"percentage points","better":"higher","digits":1,"sizes":["4M","6M","8M","10M","14M","16M","20M","60M","90M","150M","300M","530M","1B"],"n_params":[3744832,6010464,8538240,9900432,14380224,16004560,19101888,57078144,97946640,151898880,319980544,530074944,1176832000],"means":[[33.7154,33.2575,34.0951,34.3136,34.7899,34.9868,35.6984,38.2813,39.7036,41.3083,44.6866,48.0492,54.6741],[33.1772,32.768,34.1036,33.7966,35.3521,35.2112,34.9151,40.5204,42.0768,43.1775,47.6276,52.0933,57.7275],[34.0994,32.9559,33.9482,34.2169,34.8286,36.4141,36.0384,40.5895,42.828,44.561,49.7485,53.2478,58.4682],[34.409,33.9133,33.7843,34.3249,35.406,34.8759,35.4244,39.8079,43.0899,45.313,49.5003,53.3353,58.9157],[33.3231,33.4475,33.8211,33.9623,34.9242,35.8559,35.706,41.1584,42.8042,45.7631,50.2846,53.8751,58.697],[33.6314,33.522,33.9717,34.5422,34.8939,35.9019,36.2617,41.7756,44.4722,46.0332,50.2334,54.0047,57.0568],[32.957,33.807,34.2592,34.5286,34.9422,35.6902,35.6973,41.512,43.6103,45.9024,50.6885,54.0789,58.4126],[34.0099,33.9275,34.3679,34.4835,35.413,35.7921,36.2579,40.7142,43.6838,46.5925,49.5723,51.9005,54.3305],[33.9714,34.304,34.7927,33.9848,33.9777,34.8485,34.4838,38.7319,41.4499,42.1531,47.2363,49.9007,55.9709],[33.7847,34.2022,34.0444,34.0592,34.3738,34.5398,35.0087,39.3879,41.0319,42.9019,47.3865,50.2719,56.2161],[34.005,34.2186,33.5453,33.6971,35.6623,35.1457,35.3665,39.7182,41.6997,43.4339,47.9446,50.8539,56.4724],[33.3085,33.1471,33.9129,34.2138,34.4963,35.0664,34.3659,38.5844,39.093,40.6044,43.5831,46.6656,51.3022],[34.8138,33.6014,33.3812,33.6744,34.3929,33.9733,34.471,38.0439,38.5473,40.0406,43.9093,47.632,53.0251],[33.5814,32.9129,33.6357,34.2021,34.3166,34.5329,34.6837,38.5682,40.2988,41.715,45.652,48.9891,54.4842],[34.6348,33.9123,33.2299,33.2592,34.7486,34.3154,34.4206,37.8673,38.8893,40.0782,44.0592,47.213,53.5678],[34.8694,33.9689,33.5173,34.1727,34.9724,35.239,34.9219,38.7887,40.1263,40.3156,44.6237,48.1082,54.1187],[34.6667,34.1886,33.7811,34.5591,34.1384,34.0433,34.4091,38.165,39.5503,41.0058,43.8699,47.9137,54.3539],[33.688,33.347,33.7735,34.169,35.0891,34.8394,35.1692,39.489,40.5485,41.8965,46.576,50.135,55.6209],[34.2127,33.2594,33.8055,34.3207,34.1804,35.1228,35.1442,38.4408,39.9493,43.0506,45.659,49.7556,55.2016],[33.3137,33.3091,34.5482,34.2592,35.0382,35.8317,35.349,39.4537,42.0443,44.1497,48.5766,52.7009,58.4416],[33.9885,33.5124,33.7424,34.7688,35.0128,35.0735,36.3365,38.9356,41.6296,43.8793,48.4083,52.4845,57.8751],[33.7535,33.4103,33.6211,34.0943,35.935,36.0571,36.4105,41.1652,42.6623,44.8111,49.1286,53.1407,58.9384],[33.7685,33.0317,33.9562,33.9564,34.882,34.9776,35.3433,39.2721,42.0277,43.8704,47.8768,52.1311,56.9374],[33.9179,33.3862,34.1657,34.1775,35.2003,35.2237,36.1444,40.515,42.858,44.5345,48.4653,52.3173,56.9596],[33.5717,33.18,33.7023,33.8066,34.6311,35.139,35.1027,39.4143,42.1325,44.2305,48.5634,52.1368,57.4091]],"cutoffs":{"20M":{"pred":[40.6235,39.4775,45.5733,39.0986,42.2012,44.0091,42.0412,42.7221,34.8168,36.5979,39.0524,38.2671,35.7208,37.6069,35.9795,38.217,34.1966,40.9578,40.1837,40.4293,38.5008,46.0531,41.7911,42.9305,41.3818],"wrong_direct":76,"wrong_law":86,"sd_err":2.62,"sd_obs":2.08},"60M":{"pred":[43.6062,46.6168,47.4269,40.8762,43.5615,45.4522,42.4616,44.7358,37.4065,39.2432,39.646,42.7163,37.8383,40.6975,36.5772,40.3831,35.2234,41.9276,42.6449,45.6042,45.435,46.8255,43.1074,45.074,42.0431],"wrong_direct":67,"wrong_law":86,"sd_err":2.83,"sd_obs":2.08},"150M":{"pred":[44.8879,48.9755,50.5878,51.1649,50.7966,53.1995,51.9061,52.0669,47.483,47.6232,48.9004,44.0503,43.4788,46.2668,44.3782,44.5999,44.7745,46.8158,45.4877,49.2999,48.5734,51.2588,49.5219,50.8389,49.8354],"wrong_direct":53,"wrong_law":50,"sd_err":1.79,"sd_obs":2.08},"300M":{"pred":[45.0927,49.2912,50.7606,51.3273,51.804,53.308,52.0792,52.2449,47.6106,47.8037,49.0786,44.961,44.3832,46.4541,44.4895,45.9912,44.9671,47.0702,45.6777,49.4882,48.7527,51.5292,49.7094,51.0216,50.0218],"wrong_direct":44,"wrong_law":55,"sd_err":1.75,"sd_obs":2.08}}}]};
/* case4-recipes: why scaling-law extrapolation mis-ranks recipes (DataDecide).
   Left: each recipe's three-seed mean relative to the median recipe, by model size.
   Right: direct ranking (value at the largest available size) -> observed at 1B <- scaling-law prediction at 1B.
   Lines that cross between two columns are pairs of recipes whose order is reversed. */
(function () {
  "use strict";
  var ID = "case4-recipes";
  try {
    var fig = document.querySelector('figure.sl-fig[data-sl="' + ID + '"]');
    var D = (window.SL_DATA || {})[ID];
    if (!fig || !D) return;
    var live = fig.querySelector(".sl-live");
    if (!live) return;

    var NS = "http://www.w3.org/2000/svg";
    var W = 850, H = 452;
    var L = { x0: 74, x1: 528, y0: 36, y1: 372 };      // left panel (plot area)
    var R = { x0: 560, x1: 842 };                       // right panel, same y range
    var COLS = [R.x0 + 44, (R.x0 + R.x1) / 2, R.x1 - 44];
    var TICKS = ["4M", "10M", "20M", "60M", "150M", "300M", "1B"];

    var state = { metric: 0, cutoff: D.cutoffs[0], hover: -1 };
    try {
      var init = JSON.parse(fig.getAttribute("data-state") || "{}");
      if (typeof init.metric === "number" && D.metrics[init.metric]) state.metric = init.metric;
      if (D.cutoffs.indexOf(init.cutoff) >= 0) state.cutoff = init.cutoff;
      if (typeof init.hover === "number") state.hover = init.hover;
    } catch (e) { /* ignore a malformed data-state */ }

    function el(name, attrs, parent, text) {
      var n = document.createElementNS(NS, name);
      for (var k in attrs) n.setAttribute(k, attrs[k]);
      if (text != null) n.textContent = text;
      if (parent) parent.appendChild(n);
      return n;
    }
    function html(name, cls, parent, text) {
      var n = document.createElement(name);
      if (cls) n.className = cls;
      if (text != null) n.textContent = text;
      if (parent) parent.appendChild(n);
      return n;
    }
    function median(a) {
      var s = a.slice().sort(function (p, q) { return p - q; }), h = s.length >> 1;
      return s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2;
    }
    function num(v, d) { return v.toFixed(d).replace("-", "\u2212"); }
    function signed(v, d) { return (v >= 0 ? "+" : "\u2212") + Math.abs(v).toFixed(d); }
    function niceStep(span, target) {
      var raw = span / target, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p;
      return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p;
    }

    /* Everything that depends on the objective and the largest available size. */
    function compute() {
      var m = D.metrics[state.metric], c = m.cutoffs[state.cutoff];
      var nS = m.sizes.length, nR = D.recipes.length, i, j;
      var med = [];
      for (j = 0; j < nS; j++) med.push(median(m.means.map(function (row) { return row[j]; })));
      var rel = m.means.map(function (row) { return row.map(function (v, k) { return v - med[k]; }); });
      var ic = m.sizes.indexOf(state.cutoff);
      var pm = median(c.pred);
      var pred = c.pred.map(function (v) { return v - pm; });
      // y range: fixed per objective (all sizes, predictions of all four cutoffs) so that switching the size is comparable
      var lo = Infinity, hi = -Infinity;
      for (i = 0; i < nR; i++) for (j = 0; j < nS; j++) { lo = Math.min(lo, rel[i][j]); hi = Math.max(hi, rel[i][j]); }
      D.cutoffs.forEach(function (k) {
        var p = m.cutoffs[k].pred, q = median(p);
        p.forEach(function (v) { lo = Math.min(lo, v - q); hi = Math.max(hi, v - q); });
      });
      var pad = (hi - lo) * 0.05;
      return { m: m, c: c, rel: rel, ic: ic, pred: pred, lo: lo - pad - (hi - lo) * 0.13, hi: hi + pad,
               direct: rel.map(function (r) { return r[ic]; }), obs: rel.map(function (r) { return r[nS - 1]; }) };
    }

    /* ---------- DOM skeleton ---------- */
    live.textContent = "";
    var controls = html("div", "sl-controls", live);
    function segmented(label, items, current, onPick) {
      var g = html("span", "sl-group", controls);
      g.appendChild(document.createTextNode(label + " "));
      var seg = html("span", "sl-seg", g);
      seg.setAttribute("role", "group");
      seg.setAttribute("aria-label", label);
      var buttons = items.map(function (it) {
        var b = html("button", "", seg, it.label);
        b.type = "button";
        b.setAttribute("aria-pressed", String(it.value === current()));
        b.addEventListener("click", function () {
          onPick(it.value);
          buttons.forEach(function (o, k) { o.setAttribute("aria-pressed", String(items[k].value === current())); });
          render();
        });
        return b;
      });
    }
    segmented("Objective", D.metrics.map(function (m, i) { return { label: m.name, value: i }; }),
      function () { return state.metric; }, function (v) { state.metric = v; state.hover = -1; });
    segmented("Largest available model size", D.cutoffs.map(function (k) { return { label: k, value: k }; }),
      function () { return state.cutoff; }, function (v) { state.cutoff = v; });

    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, role: "img" }, null);
    live.appendChild(svg);
    var tip = html("div", "sl-tip", live);
    var readout = html("p", "sl-readout", live);
    var cur = null;       // last compute() result, with pixel scales

    /* ---------- drawing ---------- */
    function render() {
      var s = compute(), m = s.m, c = s.c, nS = m.sizes.length;
      var lx0 = Math.log(m.n_params[0] / 1.25), lx1 = Math.log(m.n_params[nS - 1] * 1.18);
      var X = function (n) { return L.x0 + (Math.log(n) - lx0) / (lx1 - lx0) * (L.x1 - L.x0); };
      var Y = function (v) { return L.y1 - (v - s.lo) / (s.hi - s.lo) * (L.y1 - L.y0); };
      s.X = X; s.Y = Y; s.px = m.n_params.map(X);
      cur = s;
      var hv = state.hover, any = hv >= 0;
      svg.textContent = "";
      svg.setAttribute("aria-label", m.name + " of 25 recipes relative to the median recipe by model size, with the two " +
        "approaches' predictions at 1B next to the observed values; largest available model size " + state.cutoff + ".");

      // shaded region: the model sizes we have
      el("rect", { x: L.x0, y: L.y0, width: s.px[s.ic] - L.x0, height: L.y1 - L.y0, fill: "var(--sl-wash)" }, svg);
      // grid + y ticks
      var step = niceStep(s.hi - s.lo, 5), d = step < 0.1 ? 2 : (step < 1 ? 1 : 0), v;
      for (v = Math.ceil(s.lo / step) * step; v <= s.hi + 1e-9; v += step) {
        if (Y(v) > L.y1 - 46) continue;                 // keep the bottom strip free for the counts
        var y = Y(v);
        el("line", { x1: L.x0, x2: L.x1, y1: y, y2: y, stroke: "var(--sl-grid)", "stroke-width": 1 }, svg);
        el("line", { x1: R.x0, x2: R.x1, y1: y, y2: y, stroke: "var(--sl-grid)", "stroke-width": 1 }, svg);
        el("text", { x: L.x0 - 8, y: y + 4.5, "text-anchor": "end", "font-size": 13 }, svg, Math.abs(v) < 1e-9 ? "0" : num(v, d));
      }
      // axes
      [[L.x0, L.x1], [R.x0, R.x1]].forEach(function (p) {
        el("line", { x1: p[0], x2: p[1], y1: L.y1, y2: L.y1, stroke: "var(--sl-axis)", "stroke-width": 1 }, svg);
        el("line", { x1: p[0], x2: p[0], y1: L.y0, y2: L.y1, stroke: "var(--sl-axis)", "stroke-width": 1 }, svg);
      });
      TICKS.forEach(function (k) {
        var i = m.sizes.indexOf(k);
        if (i < 0) return;
        el("line", { x1: s.px[i], x2: s.px[i], y1: L.y1, y2: L.y1 + 4, stroke: "var(--sl-axis)", "stroke-width": 1 }, svg);
        el("text", { x: s.px[i], y: L.y1 + 19, "text-anchor": "middle", "font-size": 13,
                     style: "fill:var(" + (k === state.cutoff ? "--sl-ink" : "--sl-ink2") + ")",
                     "font-weight": k === state.cutoff ? 700 : 400 }, svg, k);
      });
      el("text", { x: (L.x0 + L.x1) / 2, y: L.y1 + 42, "text-anchor": "middle", "font-size": 13.5 }, svg, "Model size (parameters)");
      // y label (two lines, rotated)
      var unit = m.unit === "nats" ? "" : ", " + m.unit;
      var yl = el("text", { transform: "translate(18," + (L.y0 + L.y1) / 2 + ") rotate(-90)", "text-anchor": "middle", "font-size": 13.5 }, svg);
      el("tspan", { x: 0, dy: 0 }, yl, m.name + " relative to");
      el("tspan", { x: 0, dy: 17 }, yl, "the median recipe" + unit + " (" + m.better + " is better)");
      // panel titles and the note in the shaded region
      el("text", { x: L.x0, y: 18, "font-size": 15, "font-weight": 700, style: "fill:var(--sl-ink)" }, svg, "Observed, by model size");
      el("text", { x: R.x0, y: 18, "font-size": 15, "font-weight": 700, style: "fill:var(--sl-ink)" }, svg, "Predicted vs. observed at 1B");
      el("text", { x: L.x0 + 7, y: L.y0 + 18, "font-size": 13 }, svg, "Available: up to " + state.cutoff);

      // left: one line per recipe
      var gl = el("g", { fill: "none", "stroke-linejoin": "round", "stroke-linecap": "round" }, svg);
      function path(i) {
        return s.rel[i].map(function (val, j) { return (j ? "L" : "M") + s.px[j].toFixed(1) + " " + Y(val).toFixed(1); }).join("");
      }
      s.rel.forEach(function (r, i) {
        if (i === hv) return;
        el("path", { d: path(i), stroke: "var(--sl-data)", "stroke-width": 1.2, opacity: any ? 0.22 : 0.8 }, gl);
      });
      // right: direct ranking -> observed <- extrapolation
      var gr = el("g", { "stroke-linecap": "round" }, svg);
      function slopes(i, w, o) {
        el("line", { x1: COLS[0], y1: Y(s.direct[i]), x2: COLS[1], y2: Y(s.obs[i]), stroke: "var(--sl-good)", "stroke-width": w, opacity: o }, gr);
        el("line", { x1: COLS[1], y1: Y(s.obs[i]), x2: COLS[2], y2: Y(s.pred[i]), stroke: "var(--sl-bad)", "stroke-width": w, opacity: o }, gr);
      }
      function dots(i, r, o) {
        var a = { r: r, stroke: "var(--sl-surface)", "stroke-width": 1, opacity: o };
        function dot(x, yv, fill) { a.cx = x; a.cy = Y(yv); a.fill = fill; el("circle", a, gr); }
        dot(s.px[s.ic], s.direct[i], "var(--sl-good)");
        dot(s.px[nS - 1], s.obs[i], "var(--sl-ink)");
        dot(COLS[0], s.direct[i], "var(--sl-good)");
        dot(COLS[1], s.obs[i], "var(--sl-ink)");
        dot(COLS[2], s.pred[i], "var(--sl-bad)");
      }
      var i;
      for (i = 0; i < s.rel.length; i++) if (i !== hv) slopes(i, 1.2, any ? 0.16 : 0.85);
      for (i = 0; i < s.rel.length; i++) if (i !== hv) dots(i, 3.6, any ? 0.22 : 1);
      if (any) {
        el("path", { d: path(hv), stroke: "var(--sl-ink)", "stroke-width": 2.4, fill: "none", "stroke-linejoin": "round" }, gl);
        slopes(hv, 2.6, 1);
        dots(hv, 5.2, 1);
      }
      // column labels and counts
      var labels = [["Direct ranking", "(value at " + state.cutoff + ")"], ["Observed", "at 1B"], ["Scaling-law", "extrapolation"]];
      labels.forEach(function (lines, k) {
        lines.forEach(function (tx, j) {
          el("text", { x: COLS[k], y: L.y1 + 19 + 16 * j, "text-anchor": "middle", "font-size": 13 }, svg, tx);
        });
      });
      [[c.wrong_direct, (COLS[0] + COLS[1]) / 2], [c.wrong_law, (COLS[1] + COLS[2]) / 2]].forEach(function (p) {
        var t = el("text", { x: p[1], y: L.y1 - 26, "text-anchor": "middle", "font-size": 13, style: "fill:var(--sl-ink)" }, svg);
        el("tspan", { "font-weight": 700 }, t, String(p[0]));
        el("tspan", {}, t, " of 300");
        el("text", { x: p[1], y: L.y1 - 10, "text-anchor": "middle", "font-size": 13, style: "fill:var(--sl-ink)" }, svg, "pairs reversed");
      });

      // readout
      readout.textContent = "";
      var dg = m.unit === "nats" ? 3 : 2, u = m.unit === "nats" ? "" : " " + m.unit;
      function add(text, bold) { (bold ? html("b", "", readout) : readout.appendChild(document.createTextNode(""))).textContent = text; }
      add(m.name + ", models up to " + state.cutoff + ": direct ranking makes ");
      add(String(c.wrong_direct), true);
      add(" incorrect selections out of 300 recipe pairs, scaling-law extrapolation ");
      add(String(c.wrong_law), true);
      add(". Across the 25 recipes, the errors of the scaling-law predictions at 1B have a standard deviation of ");
      add(num(c.sd_err, dg) + u, true);
      add("; the observed values at 1B have a standard deviation of ");
      add(num(c.sd_obs, dg) + u, true);
      add(".");
    }

    /* ---------- hover: nearest recipe ---------- */
    function nearest(x, y) {
      var s = cur, best = -1, bd = 26, i, yy;
      function lerp(xa, ya, xb, yb) { return ya + (yb - ya) * (x - xa) / (xb - xa); }
      for (i = 0; i < s.rel.length; i++) {
        yy = null;
        if (x >= s.px[0] - 12 && x <= s.px[s.px.length - 1] + 12) {
          var xc = Math.min(Math.max(x, s.px[0]), s.px[s.px.length - 1]), j = 1;
          while (j < s.px.length - 1 && s.px[j] < xc) j++;
          yy = s.Y(s.rel[i][j - 1]) + (s.Y(s.rel[i][j]) - s.Y(s.rel[i][j - 1])) * (xc - s.px[j - 1]) / (s.px[j] - s.px[j - 1]);
        } else if (x >= COLS[0] - 30 && x <= COLS[2] + 30) {
          var xr = Math.min(Math.max(x, COLS[0]), COLS[2]);
          yy = xr <= COLS[1]
            ? s.Y(s.direct[i]) + (s.Y(s.obs[i]) - s.Y(s.direct[i])) * (xr - COLS[0]) / (COLS[1] - COLS[0])
            : s.Y(s.obs[i]) + (s.Y(s.pred[i]) - s.Y(s.obs[i])) * (xr - COLS[1]) / (COLS[2] - COLS[1]);
        }
        if (yy != null && Math.abs(yy - y) < bd) { bd = Math.abs(yy - y); best = i; }
      }
      return best;
    }
    function showTip(i, px, py) {
      var s = cur, m = s.m, dg = m.digits, nS = m.sizes.length;
      tip.textContent = "";
      html("b", "", tip, D.recipes[i]);
      function row(label, raw, relv) {
        html("div", "", tip, label + ": " + num(raw, dg) + (m.unit === "nats" ? "" : "%") + " (" + signed(relv, dg) + ")");
      }
      row("Observed at " + state.cutoff, m.means[i][s.ic], s.direct[i]);
      row("Predicted at 1B", s.c.pred[i], s.pred[i]);
      row("Observed at 1B", m.means[i][nS - 1], s.obs[i]);
      html("div", "", tip, "In parentheses: relative to the median recipe").style.color = "var(--sl-ink2)";
      tip.classList.add("sl-show");
      var box = live.getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight;
      var left = px + 14, top = py - th - 10;
      if (left + tw > box.width - 4) left = px - tw - 14;
      if (left < 4) left = 4;
      if (top < 4) top = py + 16;
      tip.style.left = left + "px";
      tip.style.top = top + "px";
    }
    function onMove(ev) {
      var r = svg.getBoundingClientRect(), box = live.getBoundingClientRect();
      var x = (ev.clientX - r.left) * W / r.width, y = (ev.clientY - r.top) * H / r.height;
      var i = (y >= L.y0 - 10 && y <= L.y1 + 10) ? nearest(x, y) : -1;
      if (i !== state.hover) { state.hover = i; render(); }
      if (i >= 0) showTip(i, ev.clientX - box.left, ev.clientY - box.top);
      else tip.classList.remove("sl-show");
    }
    function onLeave() {
      tip.classList.remove("sl-show");
      if (state.hover !== -1) { state.hover = -1; render(); }
    }
    svg.addEventListener("pointermove", onMove);
    svg.addEventListener("pointerdown", onMove);
    svg.addEventListener("pointerleave", onLeave);

    render();
    fig.classList.add("sl-on");
    if (state.hover >= 0) {                       // test hook: show the tooltip for a pre-selected recipe
      var r0 = svg.getBoundingClientRect(), b0 = live.getBoundingClientRect(), k = r0.width / W;
      showTip(state.hover, r0.left - b0.left + COLS[1] * k, r0.top - b0.top + cur.Y(cur.obs[state.hover]) * k);
    }
  } catch (err) {
    if (window.console && console.warn) console.warn("case4-recipes: interactive figure disabled", err);
    try { document.querySelector('figure.sl-fig[data-sl="case4-recipes"]').classList.remove("sl-on"); } catch (e) { /* static stays */ }
  }
})();
