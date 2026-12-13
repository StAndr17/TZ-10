import {Chart} from "chart.js/auto";

export class Main {
    constructor() {
        this.xValues = ["Red", "Orange", "Yellow", "Green", "Blue"];
        this.yValues = [55, 49, 44, 24, 15];
        this.barColors = [
            "red",
            "orange",
            "yellow",
            "green",
            "blue"
        ];

        this.ctx1 = document.getElementById('pie-chart1');
        this.ctx2 = document.getElementById('pie-chart2');

        this.initCharts();
    }

    initCharts() {
        new Chart("pie-chart1", {
            type: "pie",
            data: {
                labels: this.xValues,
                datasets: [{
                    backgroundColor: this.barColors,
                    data: this.yValues
                }]
            },
            options: {
                title: {
                    display: true,
                    text: "Доходы"
                }
            }
        });

        new Chart("pie-chart2", {
            type: "pie",
            data: {
                labels: this.xValues,
                datasets: [{
                    backgroundColor: this.barColors,
                    data: this.yValues
                }]
            },
            options: {
                title: {
                    display: true,
                    text: "Расходы"
                }
            }
        });
    }
}


