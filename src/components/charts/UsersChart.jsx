import React, { useEffect, useState } from "react";
import ReactApexCharts from 'react-apexcharts';

export const UsersChart = ({ data = [], filterType = 'daily' }) => {
    const [chartState, setChartState] = useState(null);

    useEffect(() => {
        if (!data || data.length === 0) return;

        // Process data based on filter type
        let categories = [];
        let xaxisTitle = '';
        const seriesData = [];
        let columnWidth = '55%';

        if (filterType === 'daily') {
            categories = data.map(item => item.date);
            xaxisTitle = data[0]?.date || 'Date';
            columnWidth = '10px'; // Thin bars for daily view
        } 
        else if (filterType === 'monthly') {
            // Create array for all possible days in month (1-31)
            const daysInMonth = 31; // Maximum days
            const dataMap = data.reduce((acc, item) => {
                const day = parseInt(item.date.split('-')[0]);
                acc[day] = item.users;
                return acc;
            }, {});

            // Fill all days, using 0 for missing days
            for (let day = 1; day <= daysInMonth; day++) {
                categories.push(day.toString());
                seriesData.push(dataMap[day] || 0);
            }

            const sampleDate = data[0]?.date || '';
            const [_, month, year] = sampleDate.split('-');
            xaxisTitle = `${month}-${year}`;
            columnWidth = '10px'; // Thin bars for monthly view
        } 
        else if (filterType === 'yearly') {
            const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
                              'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            
            // Create array for all 12 months
            const dataMap = data.reduce((acc, item) => {
                const month = parseInt(item.date.split('-')[0]);
                acc[month] = item.users;
                return acc;
            }, {});

            // Fill all months, using 0 for missing months
            for (let month = 1; month <= 12; month++) {
                categories.push(monthNames[month - 1]);
                seriesData.push(dataMap[month] || 0);
            }

            const sampleDate = data[0]?.date || '';
            const [_, __, year] = sampleDate.split('-');
            xaxisTitle = year;
            columnWidth = '16px';
        }

        const options = {
            chart: {
                type: 'bar',
                height: 350,
                toolbar: {
                    show: false
                }
            },
            plotOptions: {
                bar: {
                    horizontal: false,
                    columnWidth: columnWidth,
                    borderRadius: 2,
                    borderRadiusApplication: 'end',
                    dataLabels: {
                        position: 'top'
                    }
                },
            },
            dataLabels: {
                enabled: false
            },
            stroke: {
                show: true,
                width: 1,
                colors: ['transparent']
            },
            xaxis: {
                categories: categories,
                title: {
                    text: xaxisTitle
                },
                axisTicks: {
                    show: false
                },
                labels: {
                    style: {
                        fontSize: '10px'
                    }
                }
            },
            yaxis: {
                title: {
                    text: 'Users'
                },
                min: 0,
                forceNiceScale: true,
                labels: {
                    formatter: function(val) {
                        return Math.floor(val) === val ? val : '';
                    }
                }
            },
            fill: {
                opacity: 1,
                colors: ['#00e396']
            },
            tooltip: {
                y: {
                    formatter: function (val) {
                        return val + (val === 1 ? " user" : " users");
                    }
                }
            },
            responsive: [{
                breakpoint: 768,
                options: {
                    chart: {
                        height: 300
                    }
                }
            }, {
                breakpoint: 480,
                options: {
                    chart: {
                        height: 250
                    },
                    xaxis: {
                        labels: {
                            rotate: -45,
                            style: {
                                fontSize: '8px'
                            }
                        }
                    }
                }
            }]
        };

        const series = [{
            name: 'Users',
            data: seriesData
        }];

        setChartState({ options, series });
    }, [data, filterType]);

    if (!chartState) return <div>Loading chart...</div>;

    return (
        <ReactApexCharts 
            options={chartState.options} 
            series={chartState.series} 
            type="bar" 
            height={350}
            width={"100%"}
        />
    );
};