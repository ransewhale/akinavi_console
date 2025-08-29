  var ctx_vacant = document.getElementById("vacant-info");
  var myLineChart_vacant = new Chart(ctx_vacant, {
    // グラフの種類：折れ線グラフを指定
    type: 'line',
    data: {
      // x軸の各メモリ
      labels: ['8月18日', '8月19日', '8月20日', '8月21日', '8月22日', '8月23日', '8月24日'],
      datasets: [
        {
          label: '空き情報',
          data: [3, 3, 3, 3, 4, 2, 1, 2],
          borderColor: "#ec4343",
          backgroundColor: "#00000000"
        }
      ],
    },
    options: {
      title: {
        display: false,
        text: '施設空き情報'
      },
      scales: {
        yAxes: [{
          ticks: {
            suggestedMax: 10,
            suggestedMin: 0,
            stepSize: 2,  // 縦メモリのステップ数
            callback: function(value, index, values){
              return  value  // 各メモリのステップごとの表記（valueは各ステップの値）
            }
          }
        }]
      },
    }
  });
  