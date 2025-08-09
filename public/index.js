document.addEventListener('DOMContentLoaded', () => {
    const menuButton = document.getElementById('menuButton');
    const landingPage = document.getElementById('landingPage');
    const nextBtn = document.getElementById('nextBtn');
    const backBtn = document.getElementById('backBtn');
    const cancelBtn = document.getElementById('cancelBtn');
    const infoPopup = document.getElementById('infoPopup');
    const dataDisplay = document.getElementById('dataDisplay');
    const previewBtn = document.getElementById('previewBtn');
    const uploadBtn = document.getElementById('uploadBtn');
    const uploadPopup = document.getElementById('uploadPopup');
    const fileInput = document.getElementById('fileInput');
    const uploadFileLocalBtn = document.getElementById('uploadFileLocalBtn');
    const uploadData = document.getElementById('uploadData');
    const dataInsightBtn = document.getElementById('dataInsightBtn');
    const dataInsightPopup = document.getElementById('dataInsightPopup');
    const dataAnalysisTable = document.getElementById('dataAnalysisTable');
    const dataVisualizationBtn = document.getElementById('dataVisualizationBtn');
    const dataVisualizationPopup = document.getElementById('dataVisualizationPopup');
    const autoAIPopup = document.getElementById('autoAIPopup');
    const hyperBtn = document.getElementById('hyperBtn');
    const hyperPopup = document.getElementById('hyperPopup');
    const overlay = document.querySelector('.overlay');
    const overlays = document.querySelector('.overlays');
    const defaultSetting = document.getElementById('defaultSetting');
    const advancedSetting = document.getElementById('advancedSetting');
    const inputFields = document.querySelectorAll('.input-field');
    const experimentName = document.getElementById('experimentName');
    const modelName = document.getElementById('modelName');
    const datasName = document.getElementById('datasName');
    const modelsType = document.getElementById('modelsType');
    const applyBtn = document.getElementById('applyBtn');
    const rows = document.querySelectorAll('.hyper-parameter tbody tr');
    const exitHyBtn = document.getElementById('exitHyBtn');
    const exitUpBtn = document.getElementById('exitUpBtn');


    rows.forEach(row => {
        const inputs = row.querySelectorAll('.input-field');
        const img = row.querySelector('.tick-box');
        
        // Function to update the image based on the input values
        const updateImage = () => {
            let allEmpty = true;
            inputs.forEach(input => {
                if (input.value.trim() !== '') {
                    allEmpty = false;
                }
            });
            if (allEmpty) {
                img.src = 'untick.png';
            } else {
                img.src = 'tick.png';
            }
        };

        // Initialize image based on initial input values
        updateImage();

        // Add event listeners to update image when inputs change
        inputs.forEach(input => {
            input.addEventListener('input', updateImage);
        });
    });







    
    function syncValues() {
        datasName.textContent = experimentName.value;
        modelsType.textContent = modelName.value;
    }


    // Add event listeners to sync values on change
    experimentName.addEventListener('change', syncValues);
    modelName.addEventListener('change', syncValues);

    // Show the popup when the button is clicked
    hyperBtn.addEventListener('click', () => {
        overlay.style.display = 'flex';
        hyperPopup.style.display = 'block';
        syncValues();
        checkStatusAndTick();
});

    // Hide the popup when clicking outside of it
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.style.display = 'none';
            hyperPopup.style.display = 'none';
        }
    });
    

    // Disable input fields for default setting
    defaultSetting.addEventListener('change', () => {
        if (defaultSetting.checked) {
            inputFields.forEach(field => {
                field.readOnly = true;
                field.style.backgroundColor = '#f9f9f9';
            });
        }
    });

    // Enable input fields for advanced setting
    advancedSetting.addEventListener('change', () => {
        if (advancedSetting.checked) {
            inputFields.forEach(field => {
                field.readOnly = false;
                field.style.backgroundColor = '#fff';
            });
        }
    });


    applyBtn.addEventListener('click', () => {
        if (hyperPopup.style.display === 'block') {

        }
        hyperPopup.style.display = 'none';
        overlay.style.display = 'none';
    });

    exitHyBtn.addEventListener('click', () => {
        if (hyperPopup.style.display === 'block') {

        }
        hyperPopup.style.display = 'none';
        overlay.style.display = 'none';
    });


    exitUpBtn.addEventListener('click', () => {
        if (uploadPopup.style.display === 'block') {

        }
        uploadPopup.style.display = 'none';
        overlays.style.display = 'none';
    });
    
    



  
    
    menuButton.addEventListener('click', () => {
        if (landingPage.style.display === 'block') {
            landingPage.style.display = 'none';
        } else {
            landingPage.style.display = 'block';
        }
    });

    


    let latestDataId = null;
    let latestFilePath = null;
    let isDataUploaded = false;


    const showFooterButtons = () => {
        cancelBtn.style.display = 'block';
        nextBtn.style.display = 'block';
        backBtn.style.display = 'block';
    };

    const hideFooterButtons = () => {
        cancelBtn.style.display = 'none';
        nextBtn.style.display = 'none';
        backBtn.style.display = 'none';
    };

    const hideNextButton = () => {
        nextBtn.style.display = 'none';
        cancelBtn.style.display = 'none';
    }

    nextBtn.addEventListener('click', () => { 
        if (dataDisplay.style.display === 'block') {
            dataDisplay.style.display = 'none';
            uploadData.style.display = 'block';
        }
    });

    uploadBtn.addEventListener('click', () => {
        hideAllPopups();
        if (uploadData.style.display === 'block') {
            uploadData.style.display = 'none';
        } else {
            uploadData.style.display = 'block';
        }
    });


    dataVisualizationBtn.addEventListener('click', () => {
        hideAllPopups();
        if (dataVisualizationPopup.style.display === 'block') {
            dataVisualizationPopup.style.display = 'none';
        } else {
            dataVisualizationPopup.style.display = 'block';
        }
    });
    
    autoAIBtn.addEventListener('click', () => {
        hideAllPopups();
        if (autoAIPopup.style.display === 'block') {
            autoAIPopup.style.display = 'none';
        } else {
            autoAIPopup.style.display = 'block';
        }
    });



    const resetCheckmarks = (section) => {
        if (section === 'infoPopup') {
            document.getElementById('selectDataCheck').textContent = '☐';
            document.getElementById('selectDataCheck').style.color = "grey";
        } else if (section === 'dataDisplay') {
            document.getElementById('previewCheck').textContent = '☐';
            document.getElementById('previewCheck').style.color = "grey";
        } else if (section === 'uploadPopup') {
            document.getElementById('uploadCheck').textContent = '☐';
            document.getElementById('uploadCheck').style.color = "grey";
        }
    };

    nextBtn.addEventListener('click', async () => {
        if (infoPopup.style.display === 'block') {
            const formData = {
                dataName: document.getElementById('dataName').value,
                fileSize: document.getElementById('fileSize').value,
                groupData: document.getElementById('groupData').value,
                category: document.getElementById('category').value,
                contentType: document.getElementById('contentType').value,
                version: document.getElementById('version').value,
                owner: document.getElementById('owner').value,
            };

            try {
                const response = await fetch('http://localhost:8080/test/dataInfor/create', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(formData),
                });

                if (response.ok) {
                    const result = await response.json();
                    latestDataId = result.id;
                    latestFilePath = result.path;
                    alert('Data created successfully');
                    const selectDataCheck = document.getElementById('selectDataCheck');
                    selectDataCheck.textContent = '☑';
                    selectDataCheck.style.color = 'green';
                    infoPopup.style.display = 'none';
                    dataDisplay.style.display = 'block';
                    await fetchData();
                } else {
                    const errorText = await response.text();
                    console.error('Error creating data:', errorText);
                    alert('Error creating data: ' + errorText);
                }
            } catch (error) {
                console.error('Error:', error);
                alert('Error creating data: ' + error.message);
            }
        } else if (dataDisplay.style.display === 'block') {
            resetCheckmarks('dataDisplay');
            infoPopup.style.display = 'none';
            dataDisplay.style.display = 'none';
            uploadPopup.style.display = 'block';
            hideNextButton(); 
        }
    });

    backBtn.addEventListener('click', () => {
        if (uploadPopup.style.display === 'block') {
            resetCheckmarks('uploadPopup');
            uploadPopup.style.display = 'none';
            dataDisplay.style.display = 'block';
            showFooterButtons();
        } else if (dataDisplay.style.display === 'block') {
            resetCheckmarks('dataDisplay');
            dataDisplay.style.display = 'none';
            infoPopup.style.display = 'block';
            showFooterButtons();
        }
    });

    previewBtn.addEventListener('click', async () => {
        hideAllPopups();
        try {
            console.log('Fetching data from API...');
            const response = await fetch('http://localhost:8080/test/dataInfor/getDataInformation?querry=1&lowerLimit=1&upperLimit=100&owner=thanhhai', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (response.ok) {
                const dataList = await response.json();
                console.log('Data fetched successfully:', dataList);
                displayDataList(dataList);
                const previewCheck = document.getElementById('previewCheck');
                previewCheck.textContent = '☑';
                previewCheck.style.color = 'green';
                showFooterButtons();  // Show buttons when previewing
            } else {
                const errorText = await response.text();
                console.error('Error fetching data:', errorText);
                alert('Error fetching data: ' + errorText);
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Error fetching data: ' + error.message);
        }
    });

    uploadBtn.addEventListener('click', () => {
        hideAllPopups();
        if (latestDataId) {
            infoPopup.style.display = 'none';
            dataDisplay.style.display = 'none';
            hideNextButton();  
        } else {
            alert('Please create or select data before uploading a file.');
        }
    });

    uploadFilesBtn.addEventListener('click', () => {
        hideAllPopups();
        uploadPopup.style.display = 'block';
        overlays.style.display = 'flex';
        uploadData.style.display = 'none';
    });

    overlays.addEventListener('click', (e) => {
        if (e.target === overlays) {
            overlays.style.display = 'none';
            uploadPopup.style.display = 'none';
        }
    });

    uploadFileLocalBtn.addEventListener('click', () => {
        hideAllPopups();
        fileInput.click();
    });

    fileInput.addEventListener('change', async (event) => {
        hideAllPopups();
        const files = event.target.files;
        if (files.length > 0 && latestDataId) {
            const formData = new FormData();
            Array.from(files).forEach(file => {
                formData.append('files', file);
            });

            formData.append('id', latestDataId);

            try {
                const response = await fetch('http://localhost:8080/test/dataInfor/upload', {
                    method: 'POST',
                    body: formData,
                });

                if (response.ok) {
                    isDataUploaded = true;
                    alert('File uploaded and data saved successfully');
                    const uploadCheck = document.getElementById('uploadCheck');
                    uploadCheck.textContent = '☑';
                    uploadCheck.style.color = 'green';;
                } else {
                    const errorText = await response.text();
                    console.error('Error uploading file:', errorText);
                    alert('Error uploading file: ' + errorText);
                }
            } catch (error) {
                console.error('Error:', error);
                alert('Error uploading file: ' + error.message);
            }
        } else {
            alert('Please create or select data before uploading a file.');
        }
    });

    nextBtn.addEventListener('click', async () => {
        hideAllPopups(); 
        if (isDataUploaded) {
            isDataUploaded = false; 
            dataInsightPopup.style.display = 'block';
             // Fetch and display raw data
             const rawDataTable = document.getElementById('rawDataTable');
             try {
                 if (latestFilePath) {
                     const rawResponse = await fetch(`http://localhost:8080/test/dataInfor/getDatasetStatistic?filePath=AI/vsli/thánhaoikhdas_7.0.csv`, {
                         method: 'GET',
                         headers: {
                             'Content-Type': 'application/json',
                         },
                     });
                     const rawData = await rawResponse.json();
                     rawDataTable.innerHTML = generateRawDataHTML(rawData);
                 rawDataTable.innerHTML = generateRawDataHTML(rawData);
                 const dataInsightCheck = document.getElementById('dataInsightCheck');
                 dataInsightCheck.textContent = '☑';
                 dataInsightCheck.style.color = 'green';
 
                  // Fetch and display data analysis
                const [missingResponse, occurrencesResponse, uniqueResponse, dataTypeResponse, rowsResponse] = await Promise.all([
                    fetch('http://localhost:8080/test/dataInfor/countMissingValues', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ filePath: "AI/vsli/thánhaoikhdas_7.0.csv" })
                    }),
                    fetch('http://localhost:8080/test/dataInfor/countOccurrencesValueByColumn', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ filePath: "AI/vsli/thánhaoikhdas_7.0.csv" })
                    }),
                    fetch('http://localhost:8080/test/dataInfor/countUniqueValues', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ filePath: "AI/vsli/thánhaoikhdas_7.0.csv" })
                    }),
                    fetch('http://localhost:8080/test/dataInfor/getColumnsDataType', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ filePath: "AI/vsli/thánhaoikhdas_7.0.csv" })
                    }),
                    fetch('http://localhost:8080/test/dataInfor/countRows', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ filePath: "AI/vsli/thánhaoikhdas_7.0.csv" })
                    }),
                ]);

                const missingValues = await missingResponse.json();
                const occurrencesValues = await occurrencesResponse.json();
                const uniqueValues = await uniqueResponse.json();
                const dataTypes = await dataTypeResponse.json();
                const numberOfRows = await rowsResponse.json();

                updateDataAnalysisTable(missingValues, occurrencesValues, uniqueValues, dataTypes, numberOfRows, rawData);
            } else {
                alert('No data available. Please upload a file first.');
            }
        } catch (error) {
            console.error('Error fetching data analysis:', error);
        }
    }
});

    dataInsightBtn.addEventListener('click', async () => {
        hideAllPopups();
        if (dataInsightPopup.style.display === 'block') {
            dataInsightPopup.style.display = 'none';
        } else {
            dataInsightPopup.style.display = 'block';

            // Fetch and display raw data
            const rawDataTable = document.getElementById('rawDataTable');
            try {
                if (latestFilePath) {
                    const rawResponse = await fetch(`http://localhost:8080/test/dataInfor/getDatasetStatistic?filePath=AI/vsli/thánhaoikhdas_7.0.csv`, {
                        method: 'GET',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                    });
                    const rawData = await rawResponse.json();
                    rawDataTable.innerHTML = generateRawDataHTML(rawData);
                rawDataTable.innerHTML = generateRawDataHTML(rawData);
                const dataInsightCheck = document.getElementById('dataInsightCheck');
                dataInsightCheck.textContent = '☑';
                dataInsightCheck.style.color = 'green';

                 // Fetch and display data analysis
                 const [missingResponse, occurrencesResponse, uniqueResponse, dataTypeResponse, rowsResponse] = await Promise.all([
                    fetch('http://localhost:8080/test/dataInfor/countMissingValues', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ filePath: "AI/vsli/thánhaoikhdas_7.0.csv" })
                    }),
                    fetch('http://localhost:8080/test/dataInfor/countOccurrencesValueByColumn', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ filePath: "AI/vsli/thánhaoikhdas_7.0.csv" })
                    }),
                    fetch('http://localhost:8080/test/dataInfor/countUniqueValues', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ filePath: "AI/vsli/thánhaoikhdas_7.0.csv" })
                    }),
                    fetch('http://localhost:8080/test/dataInfor/getColumnsDataType', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ filePath: "AI/vsli/thánhaoikhdas_7.0.csv" })
                    }),
                    fetch('http://localhost:8080/test/dataInfor/countRows', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ filePath: "AI/vsli/thánhaoikhdas_7.0.csv" })
                    }),
                ]);

                const missingValues = await missingResponse.json();
                const occurrencesValues = await occurrencesResponse.json();
                const uniqueValues = await uniqueResponse.json();
                const dataTypes = await dataTypeResponse.json();
                const numberOfRows = await rowsResponse.json();

                updateDataAnalysisTable(missingValues, occurrencesValues, uniqueValues, dataTypes, numberOfRows, rawData);
            } else {
                alert('No data available. Please upload a file first.');
            }
        } catch (error) {
            console.error('Error fetching data analysis:', error);
        }
    }
});

    const generateRawDataHTML = (data) => {
        const columns = Object.keys(data[0]);

        let tableHTML = '<thead><tr>';
        columns.forEach(column => {
            tableHTML += `<th>${column}</th>`;
        });
        tableHTML += '</tr><tbody>';

        data.forEach(row => {
            tableHTML += '<tr>';
            columns.forEach(column => {
                tableHTML += `<td>${row[column]}</td>`;
            });
            tableHTML += '</tr>';
        });

        tableHTML += '</tbody>';
        return tableHTML;
    };

    const updateDataAnalysisTable = (missingValue, occurrencesValue, uniqueValues, dataType, numberOfRows, rawData) => {
        const columns = Object.keys(rawData[0]);

        // Xóa các cột cũ
        const headerRow = dataAnalysisTable.querySelector('thead tr');
        while (headerRow.children.length > 1) {
            headerRow.removeChild(headerRow.lastChild);
        }

        // Thêm các cột mới
        columns.forEach(column => {
            const th = document.createElement('th');
            th.textContent = column;
            headerRow.appendChild(th);
        });

        // Cập nhật các giá trị cho từng hàng
        const missingRow = dataAnalysisTable.querySelector('tbody tr:nth-child(1)');
        const occurrencesRow = dataAnalysisTable.querySelector('tbody tr:nth-child(2)');
        const uniqueRow = dataAnalysisTable.querySelector('tbody tr:nth-child(3)');
        const dataTypeRow = dataAnalysisTable.querySelector('tbody tr:nth-child(4)');
        const rowsRow = dataAnalysisTable.querySelector('tbody tr:nth-child(5)');

        columns.forEach(column => {
            const missingCell = document.createElement('td');
            missingCell.textContent = missingValue[column] || 0;
            missingRow.appendChild(missingCell);

            const occurrencesCell = document.createElement('td');
            occurrencesCell.textContent = occurrencesValue[column] || 0;
            occurrencesRow.appendChild(occurrencesCell);

            const uniqueCell = document.createElement('td');
            uniqueCell.textContent = uniqueValues[column] || 0;
            uniqueRow.appendChild(uniqueCell);

            const dataTypeCell = document.createElement('td');
            dataTypeCell.textContent = dataType[column] || 'N/A';
            dataTypeRow.appendChild(dataTypeCell);
        });

        const rowsCell = document.createElement('td');
        rowsCell.colSpan = columns.length;
        rowsCell.textContent = numberOfRows.count || 0;
        rowsRow.appendChild(rowsCell);
    };
    const fetchData = async () => {
        try {
            console.log('Fetching data from API...');
            const response = await fetch('http://localhost:8080/test/dataInfor/getDataInformation?querry=1&lowerLimit=1&upperLimit=100&owner=thanhhai', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (response.ok) {
                const dataList = await response.json();
                console.log('Data fetched successfully:', dataList);
                displayDataList(dataList);
                const previewCheck = document.getElementById('previewCheck');
                previewCheck.textContent = '☑';
                previewCheck.style.color = 'green';
            } else {
                const errorText = await response.text();
                console.error('Error fetching data:', errorText);
                alert('Error fetching data: ' + errorText);
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Error fetching data: ' + error.message);
        }
    };

    const displayDataList = (dataList) => {
        infoPopup.style.display = 'none';
        dataDisplay.style.display = 'block';
        
        let tableHtml = `
            <h2>Data List</h2>
            <div class="data-table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Data Name</th>
                            <th>File Size</th>
                            <th>Group</th>
                            <th>Category</th>
                            <th>Content Type</th>
                            <th>Owner</th>
                            <th>Deleted</th>
                            <th>Version</th>
                            <th>Creation Time</th>
                            <th>File Path</th>
                            <th>Modification Time</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${dataList.map(data => `
                            <tr>
                                <td>${data.dataName}</td>
                                <td>${data.fileSize}</td>
                                <td>${data.groupData}</td>
                                <td>${data.category}</td>
                                <td>${data.contentType}</td>
                                <td>${data.owner}</td>
                                <td>${data.deleted}</td>
                                <td>${data.version}</td>
                                <td>${new Date(data.creationTime).toLocaleString()}</td>
                                <td>${data.path}</td>
                                <td>${new Date(data.modificationTime).toLocaleString()}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
        dataDisplay.innerHTML = tableHtml;
    };
    

    const selectDataBtn = document.getElementById('selectDataBtn');

    const hideAllPopups = () => {
        document.querySelectorAll('.info-popup, .upload-popup, .data-display, .data-insight-popup, .data-visualization-popu, .autoAI-popup, .hyper-popup').forEach(popup => {
            popup.style.display = 'none';
        });
    };
    

    selectDataBtn.addEventListener('click', () => {
        hideAllPopups();
        infoPopup.style.display = 'block';
        dataDisplay.style.display = 'none';
        uploadPopup.style.display = 'none';
        showFooterButtons();  // Show buttons when selecting data information
    });

    cancelBtn.addEventListener('click', () => {
        hideAllPopups();
        infoPopup.style.display = 'none';
        hideFooterButtons();  // Hide buttons when cancelled
    });

    // Initial state
    hideFooterButtons();
});




document.addEventListener("DOMContentLoaded", function() {
    const buttons = document.querySelectorAll("aside button");

    buttons.forEach(button => {
        button.addEventListener("click", function() {
            // Check if this button is already active
            if (this.classList.contains("active")) {
                this.classList.remove("active");
            } else {
                // Remove active class from all buttons
                buttons.forEach(btn => btn.classList.remove("active"));
                // Add active class to the clicked button
                this.classList.add("active");
            }
        });
    });
});



document.querySelectorAll('.dashboard-item').forEach(item => {
    item.addEventListener('click', function () {
        const dashboardId = this.id;
        const dashboardTitle = this.querySelector('h3').innerText;
        createWindow(dashboardId, dashboardTitle);
    });
});

function createWindow(dashboardId, dashboardTitle) {
    const windowElement = document.createElement('div');
    windowElement.classList.add('window');
    windowElement.innerHTML = `
        <div class="window-header">
            <span class="window-title">${dashboardTitle}</span>
            <button class="window-maximize">☐</button></button>
            <button class="window-close">X</button>
        </div>
        <div class="window-content">
            <img src="path/to/${dashboardId}.png" alt="${dashboardTitle}">
        </div>
        <div class="resize-handle resize-handle-n"></div>
        <div class="resize-handle resize-handle-e"></div>
        <div class="resize-handle resize-handle-s"></div>
        <div class="resize-handle resize-handle-w"></div>
        <div class="resize-handle resize-handle-ne"></div>
        <div class="resize-handle resize-handle-nw"></div>
        <div class="resize-handle resize-handle-se"></div>
        <div class="resize-handle resize-handle-sw"></div>
    `;
    document.body.appendChild(windowElement);

    const closeBtn = windowElement.querySelector('.window-close');
    closeBtn.addEventListener('click', function () {
        document.body.removeChild(windowElement);
    });

    const maximizeBtn = windowElement.querySelector('.window-maximize');
    maximizeBtn.addEventListener('click', function () {
        windowElement.classList.toggle('maximized');
        if (windowElement.classList.contains('maximized')) {
            windowElement.style.height = '100vh';
            windowElement.style.width = '100vw';
            windowElement.style.top = '0';
            windowElement.style.left = '0';
        } else {
            windowElement.style.height = '80%';
            windowElement.style.width = '80%';
            windowElement.style.top = '10%';
            windowElement.style.left = '10%';
        }
    });

    makeDraggable(windowElement);


    makeResizable(windowElement);
}

function makeDraggable(element) {
    const header = element.querySelector('.window-header');
    let isDragging = false;
    let startPos = { x: 0, y: 0 };
    let offset = { x: 0, y: 0 };

    header.addEventListener('mousedown', function (e) {
        isDragging = true;
        startPos = {
            x: e.clientX - offset.x,
            y: e.clientY - offset.y
        };
        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
    });

    function onMouseMove(e) {
        if (!isDragging) return;
        offset = {
            x: e.clientX - startPos.x,
            y: e.clientY - startPos.y
        };
        element.style.left = `${offset.x}px`;
        element.style.top = `${offset.y}px`;
    }

    function onMouseUp() {
        isDragging = false;
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
    }
}

function makeResizable(element) {
    const resizers = element.querySelectorAll('.resize-handle');
    let isResizing = false;
    let currentResizer;

    resizers.forEach(resizer => {
        resizer.addEventListener('mousedown', function (e) {
            isResizing = true;
            currentResizer = e.target;
            document.addEventListener('mousemove', onMouseMove);
            document.addEventListener('mouseup', onMouseUp);
        });
    });

    function onMouseMove(e) {
        if (!isResizing) return;
        const rect = element.getBoundingClientRect();
        
        if (currentResizer.classList.contains('resize-handle-n')) {
            element.style.height = rect.bottom - e.clientY + 'px';
            element.style.top = e.clientY + 'px';
        } else if (currentResizer.classList.contains('resize-handle-e')) {
            element.style.width = e.clientX - rect.left + 'px';
        } else if (currentResizer.classList.contains('resize-handle-s')) {
            element.style.height = e.clientY - rect.top + 'px';
        } else if (currentResizer.classList.contains('resize-handle-w')) {
            element.style.width = rect.right - e.clientX + 'px';
            element.style.left = e.clientX + 'px';
        } else if (currentResizer.classList.contains('resize-handle-ne')) {
            element.style.height = rect.bottom - e.clientY + 'px';
            element.style.top = e.clientY + 'px';
            element.style.width = e.clientX - rect.left + 'px';
        } else if (currentResizer.classList.contains('resize-handle-nw')) {
            element.style.height = rect.bottom - e.clientY + 'px';
            element.style.top = e.clientY + 'px';
            element.style.width = rect.right - e.clientX + 'px';
            element.style.left = e.clientX + 'px';
        } else if (currentResizer.classList.contains('resize-handle-se')) {
            element.style.height = e.clientY - rect.top + 'px';
            element.style.width = e.clientX - rect.left + 'px';
        } else if (currentResizer.classList.contains('resize-handle-sw')) {
            element.style.height = e.clientY - rect.top + 'px';
            element.style.width = rect.right - e.clientX + 'px';
            element.style.left = e.clientX + 'px';
        }
    }

    function onMouseUp() {
        isResizing = false;
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
    }
}


document.querySelectorAll('.adjust-button').forEach(button => {
    button.addEventListener('click', event => {
        const adjustMenu = document.getElementById('adjustMenu');
        adjustMenu.style.display = 'block';
        adjustMenu.style.top = `${event.clientY}px`;
        adjustMenu.style.left = `${event.clientX}px`;
    });
});

window.addEventListener('click', event => {
    const adjustMenu = document.getElementById('adjustMenu');
    if (!event.target.closest('.adjust-button') && !event.target.closest('.adjust-menu')) {
        adjustMenu.style.display = 'none';
    }
});

document.addEventListener('DOMContentLoaded', function() {
    // Toggle adjust menu display
    document.querySelectorAll('.adjust-button').forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent the click event from propagating
            const adjustMenu = e.target.closest('.dashboard-item').querySelector('.adjust-menu');
            adjustMenu.style.display = adjustMenu.style.display === 'block' ? 'none' : 'block';
        });
    });

    // Toggle sub-menu display
    document.querySelectorAll('.chart-option').forEach(option => {
        option.addEventListener('click', function(e) {
            e.stopPropagation();
            const subMenu = option.querySelector('.sub-menu');
            subMenu.style.display = subMenu.style.display === 'block' ? 'none' : 'block';
        });
    });

    // Prevent adjust menu and sub-menu from closing when clicking on inputs
    document.querySelectorAll('.sub-menu input').forEach(input => {
        input.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    });

    // Close adjust menu and sub-menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.matches('.adjust-button') && !e.target.closest('.adjust-menu')) {
            document.querySelectorAll('.adjust-menu').forEach(menu => {
                menu.style.display = 'none';
            });
            document.querySelectorAll('.sub-menu').forEach(subMenu => {
                subMenu.style.display = 'none';
            });
        }
    });
});



// Select the elements
const menuButton = document.getElementById('menuButton');
const radialMenuOverlay = document.getElementById('radialMenuOverlay');

// Function to toggle the radial menu
function toggleRadialMenu() {
    if (radialMenuOverlay.style.display === 'none' || radialMenuOverlay.style.display === '') {
        radialMenuOverlay.style.display = 'flex';
    } else {
        radialMenuOverlay.style.display = 'none';
    }
}

// Add event listener to the menu button
menuButton.addEventListener('click', toggleRadialMenu);

// Ensure radialMenuOverlay is initially hidden
radialMenuOverlay.style.display = 'none';










document.addEventListener('DOMContentLoaded', function () {
    const pipelineBtn = document.getElementById('pipelineBtn');
    const pipelineModal = document.getElementById('pipelineModal');
    const closeBtn = document.getElementsByClassName('close')[0];
    const codeEditor = document.getElementById('codeEditor');
    const resultsTable = document.getElementById('resultsTable');
    const getResultBtn = document.getElementById('getResultBtn'); 

    pipelineBtn.addEventListener('click', function () {
        pipelineModal.style.display = 'block';
    });

    closeBtn.addEventListener('click', function () {
        pipelineModal.style.display = 'none';
    });

    window.addEventListener('click', function (event) {
        if (event.target == pipelineModal) {
            pipelineModal.style.display = 'none';
        }
    });


    getResultBtn.addEventListener('click', function () {
        const query = codeEditor.innerText.trim();
        const filePath = "AI/vsli/kjdhfjksldfh_9.csv"; // Define the file path

        executeQuery(query, filePath);
    });

    










    // // Function to execute the query and display results
    // function executeQuery(query) {
    //     console.log(`Executing query: ${query}`);

    //     // Determine which dataset to use
    //     const fromPattern = /from\s+(\w+)/i;
    //     const fromMatch = fromPattern.exec(query);

    //     if (!fromMatch) {
    //         alert('Invalid query format');
    //         return;
    //     }

    //     const datasetName = fromMatch[1].toLowerCase();
    //     const dataUrl = `${datasetName}.json`;

    //     // Fetch data from the selected dataset
    //     fetch(dataUrl)
    //         .then(response => {
    //             if (!response.ok) {
    //                 throw new Error('Dataset not found');
    //             }
    //             return response.json();
    //         })
    //         .then(data => {
    //             // Clear previous results
    //             resultsTable.innerHTML = '';

    //             // Parse query to get selected columns
    //             const selectPattern = /select\s+(.+?)\s+from/i;
    //             const match = selectPattern.exec(query);

    //             if (!match) {
    //                 alert('Invalid query format');
    //                 return;
    //             }

    //             const columns = match[1].trim().split(',').map(col => col.trim());

    //             // Check if the query asks for all columns
    //             const selectAll = columns.includes('*');
    //             const headers = selectAll ? Object.keys(data[0]) : columns;

    //             // Parse WHERE clause if exists
    //             let filteredData = data;
    //             const wherePattern = /where\s+(.+)/i;
    //             const whereMatch = wherePattern.exec(query);

    //             if (whereMatch) {
    //                 const condition = whereMatch[1].trim();
    //                 filteredData = data.filter(item => {
    //                     return evaluateCondition(item, condition);
    //                 });
    //             }

    //             // Create table headers
    //             const headerRow = document.createElement('tr');
    //             headers.forEach(header => {
    //                 const th = document.createElement('th');
    //                 th.textContent = header;
    //                 headerRow.appendChild(th);
    //             });
    //             resultsTable.appendChild(headerRow);

    //             // Create table rows
    //             filteredData.forEach(row => {
    //                 const tr = document.createElement('tr');
    //                 headers.forEach(header => {
    //                     const td = document.createElement('td');
    //                     td.textContent = row[header] !== undefined ? row[header] : '';
    //                     tr.appendChild(td);
    //                 });
    //                 resultsTable.appendChild(tr);
    //             });
    //         })
    //         .catch(error => alert(error.message));
    // }






    async function executeQuery(query, filePath) {
        try {
            const url = `http://localhost:8080/test/dataInfor/getDatasetStatistic?filePath=${encodeURIComponent(filePath)}`;
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ query }),
            });

            if (!response.ok) {
                throw new Error('Failed to execute query');
            }

            const result = await response.json();
            displayResults(result);
        } catch (error) {
            console.error('Error:', error);
            alert('Error executing query');
        }
    }

    function displayResults(data) {
        resultsTable.innerHTML = '';

        if (data.length === 0) {
            resultsTable.innerHTML = '<tr><td>No results</td></tr>';
            return;
        }

        const headers = Object.keys(data[0]);
        const headerRow = document.createElement('tr');
        headers.forEach(header => {
            const th = document.createElement('th');
            th.textContent = header;
            headerRow.appendChild(th);
        });
        resultsTable.appendChild(headerRow);

        data.forEach(row => {
            const tr = document.createElement('tr');
            headers.forEach(header => {
                const td = document.createElement('td');
                td.textContent = row[header] !== undefined ? row[header] : '';
                tr.appendChild(td);
            });
            resultsTable.appendChild(tr);
        });
    }



    // Function to evaluate WHERE condition
    function evaluateCondition(item, condition) {
        const conditionPattern = /(\w+)\s*=\s*['"]?([^'"]+)['"]?/;
        const match = conditionPattern.exec(condition);

        if (!match) {
            alert('Invalid WHERE condition');
            return false;
        }

        const [_, key, value] = match;
        return item[key] && item[key].toString().toLowerCase() === value.toLowerCase();
    }

    // Add event listener for the Get Result button
    getResultBtn.addEventListener('click', function () {
        const query = codeEditor.value.trim();
        if (query.toLowerCase().startsWith('select')) {
            executeQuery(query);
        }
    });
});

document.addEventListener('DOMContentLoaded', function () {
    const pipelineBtn = document.getElementById('pipelineBtn');
    const pipelineModal = document.getElementById('pipelineModal');
    const closeBtn = document.getElementsByClassName('close')[0];
    const codeEditor = document.getElementById('codeEditor');
    const resultsTable = document.getElementById('resultsTable');
    const getResultBtn = document.getElementById('getResultBtn');

    // In-memory storage for datasets
    let datasets = {};

    // Function to fetch a dataset from a JSON file
    function fetchDataset(datasetName) {
        const dataUrl = `${datasetName}.json`;

        return fetch(dataUrl)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Failed to load dataset: ${datasetName}`);
                }
                return response.json();
            })
            .then(data => {
                datasets[datasetName] = data;
                console.log(`Dataset "${datasetName}" loaded:`, data);
            })
            .catch(error => {
                alert(error.message);
            });
    }

    pipelineBtn.addEventListener('click', function () {
        pipelineModal.style.display = 'block';
    });

    closeBtn.addEventListener('click', function () {
        pipelineModal.style.display = 'none';
    });

    window.addEventListener('click', function (event) {
        if (event.target == pipelineModal) {
            pipelineModal.style.display = 'none';
        }
    });

    const keywords = ['SELECT', 'FROM', 'WHERE', 'INSERT', 'INTO', 'VALUES', 'DELETE'];

    codeEditor.addEventListener('input', function () {
        applySyntaxHighlighting();
    });

    function applySyntaxHighlighting() {
        let code = codeEditor.innerText;

        // Escape HTML tags
        code = code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

        // Wrap keywords in span elements
        keywords.forEach(keyword => {
            const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
            code = code.replace(regex, `<span class="keyword">${keyword}</span>`);
        });

        codeEditor.innerHTML = code;
        placeCaretAtEnd(codeEditor);
    }

    function placeCaretAtEnd(el) {
        el.focus();
        const range = document.createRange();
        range.selectNodeContents(el);
        range.collapse(false);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
    }

    // Function to execute the query and display results
    function executeQuery(query) {
        console.log(`Executing query: ${query}`);

        const fromPattern = /from\s+(\w+)/i;
        const fromMatch = fromPattern.exec(query);

        if (!fromMatch) {
            alert('Invalid query format: missing "FROM" clause');
            return;
        }

        const datasetName = fromMatch[1].toLowerCase();

        if (!datasets[datasetName]) {
            // Load the dataset if it's not already loaded
            fetchDataset(datasetName).then(() => {
                processQuery(query, datasetName);
            });
        } else {
            processQuery(query, datasetName);
        }
    }

    // Process the query after ensuring the dataset is loaded
    function processQuery(query, datasetName) {
        if (query.toLowerCase().startsWith('select')) {
            handleSelectQuery(query, datasetName);
        } else if (query.toLowerCase().startsWith('insert')) {
            handleInsertQuery(query, datasetName);
        } else if (query.toLowerCase().startsWith('delete')) {
            handleDeleteQuery(query, datasetName);
        } else {
            alert('Unsupported query type');
        }
    }

    // Handle SELECT queries
    function handleSelectQuery(query, datasetName) {
        const data = datasets[datasetName];

        if (!data) {
            alert('Dataset not found');
            return;
        }

        resultsTable.innerHTML = '';

        const selectPattern = /select\s+(.+?)\s+from/i;
        const match = selectPattern.exec(query);

        if (!match) {
            alert('Invalid query format');
            return;
        }

        const columns = match[1].trim().split(',').map(col => col.trim());
        const selectAll = columns.includes('*');
        const headers = selectAll ? Object.keys(data[0]) : columns;

        let filteredData = data;
        const wherePattern = /where\s+(.+)/i;
        const whereMatch = wherePattern.exec(query);

        if (whereMatch) {
            const condition = whereMatch[1].trim();
            filteredData = data.filter(item => {
                return evaluateCondition(item, condition);
            });
        }

        const headerRow = document.createElement('tr');
        headers.forEach(header => {
            const th = document.createElement('th');
            th.textContent = header;
            headerRow.appendChild(th);
        });
        resultsTable.appendChild(headerRow);

        filteredData.forEach(row => {
            const tr = document.createElement('tr');
            headers.forEach(header => {
                const td = document.createElement('td');
                td.textContent = row[header] !== undefined ? row[header] : '';
                tr.appendChild(td);
            });
            resultsTable.appendChild(tr);
        });
    }

    // Handle INSERT queries
    function handleInsertQuery(query, datasetName) {
        const insertPattern = /insert\s+into\s+(\w+)\s*\((.+?)\)\s*values\s*\((.+?)\)/i;
        const match = insertPattern.exec(query);

        if (!match) {
            alert('Invalid INSERT query format');
            return;
        }

        const columns = match[2].split(',').map(col => col.trim());
        const values = match[3].split(',').map(value => value.trim().replace(/['"]/g, ''));

        const data = datasets[datasetName];

        if (!data) {
            alert('Dataset not found');
            return;
        }

        const newRow = {};
        columns.forEach((col, index) => {
            newRow[col] = values[index];
        });

        data.push(newRow);
        alert('Record inserted successfully');
    }

    // Handle DELETE queries
    function handleDeleteQuery(query, datasetName) {
        const deletePattern = /delete\s+from\s+(\w+)\s+where\s+(.+)/i;
        const match = deletePattern.exec(query);

        if (!match) {
            alert('Invalid DELETE query format');
            return;
        }

        const condition = match[2].trim();
        const data = datasets[datasetName];

        if (!data) {
            alert('Dataset not found');
            return;
        }

        const initialLength = data.length;
        datasets[datasetName] = data.filter(item => !evaluateCondition(item, condition));

        const deletedCount = initialLength - datasets[datasetName].length;
        alert(`${deletedCount} record(s) deleted`);
    }

    // Function to evaluate WHERE condition
    function evaluateCondition(item, condition) {
        const conditionPattern = /(\w+)\s*=\s*['"]?([^'"]+)['"]?/;
        const match = conditionPattern.exec(condition);

        if (!match) {
            alert('Invalid WHERE condition');
            return false;
        }

        const [_, key, value] = match;
        return item[key] && item[key].toString().toLowerCase() === value.toLowerCase();
    }

    getResultBtn.addEventListener('click', function () {
        const query = codeEditor.innerText.trim();
        executeQuery(query);
    });
});
