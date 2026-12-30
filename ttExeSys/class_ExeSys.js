///////////////////////////////////////////////////////////////////////////////
// file: class_ExeSys.js 
// author: Gary Eades (GSE79)
// repo: https://github.com/GSE79/GSE79.github.io
// 
// This is the execution system (ExeSys) class definition.  The ExeSys executes
// models and provides API access to each model.
class modelExecutionSystem {

    // Class Fields (consider making private...)
    //activeModel;            // Link to the active model for execution
    //guitimerPeriodMS;       // Time Period of GUI backend execution (ms)
    //guitimerHTMLModulo;     // Modulo Value, Every Modulo cycles, html updates
    //intervalCounter;        // Execution Cycle Counter
    //updateCounter;          // HTML Update Cycle Counter
    //messageOutCounter;      // Worker Request Message Counter
    //messageInCounter;       // Worker Response Message Counter

    // Constructor for the Execution System Class
    constructor() {
        this.runRealTime = true;
        this.guitimerPeriodMS = 100;         // 100 ms main gui timer
        this.guitimerHTMLModulo = 10;        // update html every 10th cycle
        this.activeModel = null;
        this.intervalCounter = 0;
        this.updateCounter = 0;
        this.messageOutCounter = 0;
        this.messageInCounter = 0;
        this.running = false;
        this.reset = false;
        // More Class Fields, not declared above...
        this.headerLink = document.getElementById("ttExeSys_header");       // link to the exesys header div
        this.headerPainted = false;                                         // trigger to (re)paint header
        this.headerActiveModel = null;                                      // link to indication of Active Model
        this.activeModelNameUpdate = false;                                 // trigger to update Active Model indication
        this.footerLink = document.getElementById("ttExeSys_footer");       // link to exesys footer div
        this.footerPainted = false;                                         // trigger to (re)paint footer
        this.treeViewLink = document.getElementById("ttExeSys_treeview");   // link to exesys treeview div
        this.treeViewPainted = false;                                       // trigger to (re)paint treeview div
        this.mainViewDiv = document.getElementById("ttExeSys_mainview");
        this.modelsUpdateDeltaTime = 0;
        this.modelsExeDeltaTime = 0;
        this.mainViewDiv.addEventListener('dragover', function(event) {
            event.preventDefault();
            event.dataTransfer.dropEffect = "copy";                            
        });
        this.mainViewDiv.addEventListener('drop', function(event) {
            event.preventDefault();
            // this.draggedObject now references element.valueobject
            
            // add this valueobject to the chart            
            draggedObject.addValuetoSciChart();
            
            // reset the reference
            draggedObject = null;
        });
    }
    setActiveModel(modelLink){
        this.activeModel = modelLink;           // set active model link
        this.activeModelNameUpdate = true;      // trigger to update header name field
        this.treeViewPainted = false;           // trigger to repaint treeview div
    }
    resetActiveModel(){
        this.activeModel = null;                // reset active model link
        this.activeModelNameUpdate = true;      // trigger to update header name field
        this.treeViewPainted = false;           // trigger to repaint treeview div
    }
    startTimedExecution(){
        if(this.activeModel!=null){
            this.activeModel.running = true;
        }
    }
    stopTimedExecution(){
        if(this.activeModel!=null){
            this.activeModel.running = false;
        }
    }
    resetTimedExecution(){

    }

    /////////////////////////////////////////////////////////////////
    // helper methods to paint html elements
    paintHeader() {
        let htmlString = `<h1>Simple Model Explorer</h1>
            <h3 id="activeModel" class='clickablelistitem' onclick='bResetActiveModel()'>active model: no model selected</h3>
            <span><button type="button" onclick="ModelExeSys.startTimedExecution()">Start</button><button type="button" onclick="ModelExeSys.stopTimedExecution()">Stop</button><button type="button" onclick="ModelExeSys.resetTimedExecution()">Reset</button> </span>`;
        this.headerLink.innerHTML = htmlString;
        this.headerActiveModel = document.getElementById("activeModel");
        this.headerPainted = true;
        this.activeModelNameUpdate = true; 
        
    }
    paintModelsListTreeView(){
        let htmlString = `<h3>Select a Model Instance</h3>
        <dl>`;
        Model.modelInstanceArray.forEach((modelInstance) => {
            htmlString = htmlString + "\n<dt class='clickablelistitem' onclick='Model.modelSelectionArray["+modelInstance.staticarrayindex.toString(10)+"]()'>" + modelInstance.instanceName.value + "</dt>";
            htmlString = htmlString + "\n<dd class='clickablelistitem' onclick='Model.modelSelectionArray["+modelInstance.staticarrayindex.toString(10)+"]()'>" + modelInstance.modelDescription.value + "</dd>"; 
        });
        htmlString = htmlString + "\n</dl>"; 
        this.treeViewLink.innerHTML = htmlString;

    }
    linkElementsValues(prefixString, valueArray)
    {
        // link list items with value objects
        // add right click handler for editing values
        let index = 0;
        valueArray.forEach(function (prop) {
            let el = document.getElementById(prefixString+index)
            el.valueobject = prop;  
            el.valueobject.treeviewLIref = el;
            el.draggable = true;
            el.addEventListener('contextmenu', function(event) {
                event.preventDefault(); // Prevent default browser menu
                let userInput = prompt(el.valueobject.instancedesc, el.valueobject.value);
                if (userInput !== null) {
                    el.valueobject.value = userInput;                    
                }                              
            });
            el.addEventListener('dragstart', function(event) {
                draggedObject = el.valueobject;
                event.dataTransfer.setData("text/plain", "");                             
            });
            el.addEventListener('dragend', function(event) {
                draggedObject = null;                            
            });
            index++;
        });
    }
    paintActiveModelTreeView(){
        let htmlString = "<h3>"+this.activeModel.instanceName.value+"</h3>";
        htmlString += "\n<ul class='tree'>";
        htmlString += "\n<li>Execution System";
        htmlString += "\n<ul>";
        htmlString += "\n<li>Properties";
        htmlString += "\n<ul>";

        htmlString += "\n</ul>";
        htmlString += "\n</li>";
        htmlString += "\n<li>States";
        htmlString += "\n<ul>";

        htmlString += "\n</ul>";
        htmlString += "\n</li>";
        htmlString += "\n</ul>";
        htmlString += "\n</li>";
        htmlString += "\n<li>"+this.activeModel.modelType.value;
        htmlString += "\n<ul>";
        htmlString += "\n<li>Properties";
        htmlString += "\n<ul>";
        let index = 0;
        this.activeModel.properties.forEach(function (prop) {            
            htmlString += "\n<li id=prop"+index+">" + prop.getValueDescriptionAndValueString() + "</li>";
            index++;
        });
        htmlString += "\n</ul>";
        htmlString += "\n</li>";
        htmlString += "\n<li>States";
        htmlString += "\n<ul>";
        index = 0;
        this.activeModel.states.forEach(function (prop) {
            htmlString += "\n<li id=state"+index+">" + prop.getValueDescriptionAndValueString() + "</li>";
            index++;
        });
        htmlString += "\n</ul>";
        htmlString += "\n</li>";
        htmlString += "\n</ul>";
        htmlString += "\n</li>";
        htmlString += "\n</ul>";
        this.treeViewLink.innerHTML = htmlString;

        // link list items with value objects
        this.linkElementsValues("prop", this.activeModel.properties);
        this.linkElementsValues("state", this.activeModel.states);

        // Attach click event to all <li> that have children
        document.querySelectorAll(".tree li").forEach(function (li) {
            if (li.querySelector("ul")!=null) {
                li.addEventListener("click", function (e) {
                    e.stopPropagation(); // Prevent event bubbling
                    li.classList.toggle("expanded");                                            
                });
            }
        });
    }
    
    paintTreeView(){
        if(this.activeModel != null)
        {
            this.paintActiveModelTreeView();
        }
        else
        {
            this.paintModelsListTreeView();
        }
        this.treeViewPainted = true;
    }
    paintFooter(){
        let htmlString = "<h3>Plots upate time (ms)"+this.modelsUpdateDeltaTime+"</h3>";
        htmlString += "<h3>Model execution time (ms)"+this.modelsExeDeltaTime+"</h3>";
        this.footerLink.innerHTML = htmlString;
        this.footerPainted = true;
    }
    /////////////////////////////////////////////////////////////////
    // methods to update html elements
    // - (re)paint only iff triggered
    updateHeader() {
        if(!this.headerPainted)
        {
            this.paintHeader();
            this.activeModelNameUpdate = true;
        }
        if(this.activeModelNameUpdate)
        {
            if(this.activeModel != null)
            {
                this.headerActiveModel.innerHTML = this.activeModel.modelType.value + ": '"+this.activeModel.instanceName.value+"' (click to de-select)";
            }
            else
            {
                this.headerActiveModel.innerHTML = "No Model Selected";
            }
            this.activeModelNameUpdate = false;
        }
    }
    updateTreeView() {
        if(!this.treeViewPainted)
        {
            this.paintTreeView();
            
        }
        if(this.activeModel!=null){
            this.activeModel.properties.forEach(function (prop) {
            prop.treeviewLIref.innerHTML = prop.getValueDescriptionAndValueString();
            });
            this.activeModel.states.forEach(function (prop) {
            prop.treeviewLIref.innerHTML = prop.getValueDescriptionAndValueString();
            }); 
        }
         
         
        
    }
    updateFooter() {
        if(!this.footerPainted)
        {
            this.paintFooter();
            
        }
        let htmlString = "<h3>Plots upate time (ms) "+this.modelsUpdateDeltaTime+"</h3>";
        htmlString += "<h3>Model execution time (ms) "+this.modelsExeDeltaTime+"</h3>";
        this.footerLink.innerHTML = htmlString;
    }
    updateHTML() {
        this.updateHeader();
        this.updateTreeView();        
        this.updateFooter();

        // Models HTML
        if(this.activeModel != null)
        {   
            
            if(this.activeModel.running){
                let modelsUpdateStartTime = performance.timeOrigin + performance.now();
                this.activeModel.properties.forEach(function (state) {
                    state.updatevaluesonSciChart();
                });
                this.activeModel.states.forEach(function (prop) {
                    prop.updatevaluesonSciChart();
                }); 
                scicharsurfaceref.zoomExtents();
                this.modelsUpdateDeltaTime = performance.timeOrigin + performance.now() - modelsUpdateStartTime;
            }              
            
        }
    }

    /////////////////////////////////////////////////////////////////
    // TIMER CALLBACK - called once per gui timer period
    GUITimer() {

        // once per gui timer period
        // execute the models
        if(this.activeModel != null)
        {
            if(this.activeModel.running)
            {                
                let modelsExeStartTime = performance.timeOrigin + performance.now();             
                
                if(this.runRealTime){
                    let loops = parseInt((this.guitimerPeriodMS/1000)/this.activeModel.deltaTime.value);
                    for(let i = 0; i < loops; i++){
                        this.activeModel.ExecuteInitReInit();
                        this.activeModel.ExecuteTimeSlice(this.guitimerPeriodMS);
                    }
                }                
                else{
                    this.activeModel.ExecuteInitReInit();
                    this.activeModel.ExecuteTimeSlice(this.guitimerPeriodMS);   
                }
                
                
                this.modelsExeDeltaTime = performance.timeOrigin + performance.now() - modelsExeStartTime;
        
            }
            else{
                if(this.activeModel.reset){
                    this.activeModel.reset = false;
            }}
                 
        }

        // execute every nth cycle
        // update relevant HTML
        // prepare next worker message
        if (this.intervalCounter % this.guitimerHTMLModulo == 0) {
            this.updateHTML();
            this.updateCounter++;
        }

        // once per gui timer period
        // increment counter
        this.intervalCounter++;
    } 
}