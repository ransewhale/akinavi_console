  var ctx_pageview = document.getElementById("pageview-info");
  var myLineChart_pageview = new Chart(ctx_pageview, {
    // グラフの種類：折れ線グラフを指定
    type: 'line',
    data: {
      // x軸の各メモリ
      labels: ['8月18日', '8月19日', '8月20日', '8月21日', '8月22日', '8月23日', '8月24日'],
      datasets: [
        {
          label: '閲覧数',
          data: [111, 123, 341, 245, 234, 234, 123, 111],
          borderColor: "#0ccce1ff",
          backgroundColor: "#00000000"
        },
        {
          label: 'お気に入り数',
          data: [10, 10, 12, 13, 15, 15, 14, 16],
          borderColor: "#f3ff09ff",
          backgroundColor: "#00000000"
        }
      ],
    },
    options: {
      title: {
        display: false,
        text: '閲覧(PV)数'
      },
      scales: {
        yAxes: [{
          ticks: {
            suggestedMax: 500,
            suggestedMin: 0,
            stepSize: 100,  // 縦メモリのステップ数
            callback: function(value, index, values){
              return  value  // 各メモリのステップごとの表記（valueは各ステップの値）
            }
          }
        }]
      },
    }
  });
  