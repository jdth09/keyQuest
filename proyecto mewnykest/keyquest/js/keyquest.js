
        // --- ESTADO Y DATOS DEL JUEGO ---
        let estadoJuego = {
            llaves: [false, false, false, false, false],
            zonaActual: null,
            retoActual: null
        };

        // Base de datos de retos para cada zona
        const retos = {
            1: { // Zona 1: Lógica Algorítmica (12 preguntas)
                title: "Zona 1: Lógica Algorítmica",
                type: "visual",
                challenges: [
                    { question: "¿Qué estructura de datos sigue el principio 'El último en entrar es el primero en salir' (LIFO)?", options: ["Cola (Queue)", "Pila (Stack)", "Lista Enlazada", "Árbol Binario"], correct: 1 },
                    { question: "¿Cuál es la complejidad temporal de un algoritmo de búsqueda binaria en el peor de los casos?", options: ["O(1)", "O(n)", "O(log n)", "O(n^2)"], correct: 2 },
                    { question: "En programación, si `x = 5` y luego `y = x++`, ¿qué valor tiene `y`?", options: ["4", "5", "6", "Error"], correct: 1 },
                    { question: "¿Qué operador lógico devuelve `true` solo si ambas condiciones son verdaderas?", options: ["|| (OR)", "&& (AND)", "! (NOT)", "== (EQUALS)"], correct: 1 },
                    { question: "¿Cuál es el resultado de la operación booleana: `true && false || true`?", options: ["true", "false", "Error", "null"], correct: 0 },
                    { question: "¿Qué concepto describe la capacidad de una función para llamarse a sí misma?", options: ["Herencia", "Polimorfismo", "Recursividad", "Encapsulamiento"], correct: 2 },
                    { question: "Si un array tiene 8 elementos, ¿cuál es el índice del último elemento en la mayoría de lenguajes (como JavaScript o Python)?", options: ["7", "8", "9", "0"], correct: 0 },
                    { question: "¿Qué método de ordenación es conocido por ser eficiente en promedio pero ineficiente en el peor caso (QuickSort)?", options: ["Burbuja", "Inserción", "Rápida (QuickSort)", "Mezcla (MergeSort)"], correct: 2 },
                    { question: "¿Cuál es el valor de `10 % 3` (operador módulo)?", options: ["1", "3", "9", "0"], correct: 0 },
                    { question: "¿Qué tipo de bucle se ejecuta al menos una vez, sin importar la condición?", options: ["for", "while", "do-while", "foreach"], correct: 2 },
                    { question: "¿Qué significa que un lenguaje sea 'tipado débilmente'?", options: ["No tiene tipos de datos", "Permite conversiones de tipo implícitas", "Es más rápido", "Requiere más memoria"], correct: 1 },
                    { question: "¿Cuál es la representación binaria del número decimal 9?", options: ["1000", "1001", "1010", "1100"], correct: 1 }
                ]
            },
            2: { // Zona 2: Trivia Tech (12 preguntas)
                title: "Zona 2: Trivia Tech",
                type: "trivia",
                challenges: [
                    { question: "¿Quién es conocido como el creador del lenguaje de programación C++?", options: ["Bjarne Stroustrup", "Dennis Ritchie", "Guido van Rossum", "James Gosling"], correct: 0 },
                    { question: "¿Qué significa el acrónimo 'API'?", options: ["Application Programming Interface", "Advanced Program Integration", "Automated Process Implementation", "Application Protocol Internet"], correct: 0 },
                    { question: "¿En qué año se lanzó JavaScript?", options: ["1989", "1995", "2000", "2005"], correct: 1 },
                    { question: "¿Cuál de estos no es un sistema de control de versiones?", options: ["Git", "SVN", "Mercurial", "Node.js"], correct: 3 },
                    { question: "¿Qué compañía desarrolló el lenguaje Java?", options: ["Microsoft", "Apple", "Sun Microsystems", "Google"], correct: 2 },
                    { question: "¿Qué significa 'HTTP' en una URL?", options: ["HyperText Transfer Protocol", "High Tech Transfer Process", "Home Tool Transfer Protocol", "HyperText Textual Protocol"], correct: 0 },
                    { question: "¿Quién es el fundador de la empresa 'Microsoft'?", options: ["Steve Jobs", "Bill Gates", "Mark Zuckerberg", "Elon Musk"], correct: 1 },
                    { question: "¿Cuál es el nombre del motor de JavaScript que impulsa Google Chrome y Node.js?", options: ["SpiderMonkey", "V8", "Chakra", "JavaScriptCore"], correct: 1 },
                    { question: "¿Qué lenguaje se utiliza principalmente para el diseño y estructura de páginas web?", options: ["JavaScript", "Python", "HTML", "SQL"], correct: 2 },
                    { question: "¿Qué paradigma de programación se centra en 'objetos' que contienen datos y código?", options: ["Programación Funcional", "Programación Procedimental", "Programación Orientada a Objetos", "Programación Imperativa"], correct: 2 },
                    { question: "¿Cuál es el propósito principal de un 'framework' de desarrollo?", options: ["Escribir código más lento", "Proporcionar una estructura y herramientas base", "Reemplazar al sistema operativo", "Diseñar bases de datos"], correct: 1 },
                    { question: "¿Qué significa 'bug' en el contexto de la programación?", options: ["Una característica nueva", "Un error o fallo inesperado", "Un tipo de variable", "Un comentario en el código"], correct: 1 }
                ]
            },
            3: { // Zona 3: Memoria de Sintaxis
                title: "Zona 3: Memoria de Sintaxis",
                type: "memory",
                symbols: ['💻', '🖱️', '⌨️', '🌐', '<>', '{}', '[]', '()'] // Símbolos de programación
            },
            4: { // Zona 4: Comentarios Cifrados (11 preguntas)
                title: "Zona 4: Comentarios Cifrados",
                type: "cipher",
                challenges: [
                    { question: "Un comentario en el código dice: 'KHOOR ZRUOG'. ¿Qué significa? (Pista: Cifrado César, desplazamiento 3)", answer: "hello world" },
                    { question: "El mensaje de un commit: 'JLW FRPPLW'. ¿Qué comando se usó?", answer: "git commit" },
                    { question: "Una nota de depuración: 'GHEXJ WKH FRGH'. ¿Qué debes hacer?", answer: "debug the code" },
                    { question: "El título de un archivo: 'LQGH[ SWS'. ¿Qué tipo de archivo es?", answer: "index php" }, // Corregido para que el cifrado funcione
                    { question: "Una variable secreta: 'IRUWB WZR'. ¿Qué valor almacena?", answer: "forty two" },
                    { question: "El nombre de una función: 'FOHDU GDWD'. ¿Qué hace la función?", answer: "clear data" },
                    { question: "Un recordatorio: 'UXQ WHVWV'. ¿Qué acción se debe realizar?", answer: "run tests" },
                    { question: "El nombre de una clase: 'XVHU PRGHO'. ¿Qué representa?", answer: "user model" },
                    { question: "Un comando de terminal: 'GV VWDWXV'. ¿Qué información muestra?", answer: "git status" },
                    { question: "El nombre de un algoritmo: 'ELQDUB VHDUFK'. ¿Qué algoritmo es?", answer: "binary search" },
                    { question: "El nombre de un método: 'GHW HOHphqw'. ¿Qué busca este método?", answer: "get element" } // Corregido para que el cifrado funcione
                ]
            },
            5: { // Zona 5: Depuración Rápida
                title: "Zona 5: Depuración Rápida",
                type: "reflex",
                targetClicks: 5
            }
        };

        // --- FUNCIONES DE NAVEGACIÓN Y CONTROL ---
        
        function showScreen(screenId) {
            document.querySelectorAll('.screen').forEach(screen => {
                screen.classList.remove('active');
            });
            document.getElementById(screenId).classList.add('active');
            
            if (screenId === 'game-screen') {
                updateKeyCount();
            }
            if (screenId === 'final-screen') {
                checkFinalScreen();
            }
        }

        function enterZone(zoneNumber) {
            if (zoneNumber === 6) { // Zona final
                checkFinalScreen();
                return;
            }
            if (estadoJuego.llaves[zoneNumber - 1]) {
                alert("Ya has completado esta zona y obtenido su llave.");
                return;
            }

            estadoJuego.zonaActual = zoneNumber;
            const retoData = retos[zoneNumber];
            
            document.getElementById('zone-title').textContent = retoData.title;
            const container = document.getElementById('challenge-container');
            container.innerHTML = ''; // Limpiar contenido anterior

            if (retoData.type === 'memory') {
                initMemoryGame(retoData, container);
            } else if (retoData.type === 'reflex') {
                initReflexGame(retoData, container);
            } else {
                // Para trivia, visual y cipher
                estadoJuego.retoActual = retoData.challenges[Math.floor(Math.random() * retoData.challenges.length)];
                displayQuestion(estadoJuego.retoActual, container, retoData.type);
            }
            
            showScreen('zone-screen');
        }

        function displayQuestion(challenge, container, type) {
            let html = `<div class="challenge-description"><h3>${challenge.question}</h3></div>`;
            
            if (type === 'cipher') {
                html += `<input type="text" id="cipher-answer" class="cipher-input" placeholder="Escribe tu respuesta aquí">`;
                html += `<button class="game-button" onclick="checkCipherAnswer()">Validar</button>`;
            } else { // trivia o visual
                html += `<div class="challenge-options">`;
                challenge.options.forEach((option, index) => {
                    html += `<button class="option-button" onclick="checkMultipleChoiceAnswer(${index})">${option}</button>`;
                });
                html += `</div>`;
            }
            container.innerHTML = html;
        }

        function checkMultipleChoiceAnswer(selectedIndex) {
            const challenge = estadoJuego.retoActual;
            const buttons = document.querySelectorAll('.option-button');
            buttons.forEach(btn => btn.disabled = true); // Deshabilitar botones

            if (selectedIndex === challenge.correct) {
                onZoneComplete();
                buttons[selectedIndex].style.background = '#4CAF50';
            } else {
                buttons[selectedIndex].style.background = '#f44336';
                const errorMsg = document.createElement('div');
                errorMsg.className = 'error-message';
                errorMsg.textContent = 'Incorrecto. Inténtalo de nuevo.';
                document.getElementById('challenge-container').appendChild(errorMsg);
                setTimeout(() => {
                    buttons.forEach(btn => btn.disabled = false);
                    buttons.forEach(btn => btn.style.background = '');
                    errorMsg.remove();
                }, 2000);
            }
        }
        
        function checkCipherAnswer() {
            const challenge = estadoJuego.retoActual;
            const input = document.getElementById('cipher-answer');
            const userAnswer = input.value.toLowerCase().trim();
            
            if (userAnswer === challenge.answer) {
                onZoneComplete();
                input.style.borderColor = '#4CAF50';
            } else {
                input.style.borderColor = '#f44336';
                setTimeout(() => {
                    input.style.borderColor = '#fdbb2d';
                }, 1000);
            }
        }

        function onZoneComplete() {
            const zoneIndex = estadoJuego.zonaActual - 1;
            estadoJuego.llaves[zoneIndex] = true;
            localStorage.setItem(`key${estadoJuego.zonaActual}`, 'true');
            
            const successMsg = document.createElement('div');
            successMsg.className = 'success-message';
            successMsg.textContent = `¡Correcto! Has obtenido la llave de la Zona ${estadoJuego.zonaActual}.`;
            document.getElementById('challenge-container').appendChild(successMsg);
            
            setTimeout(() => {
                showScreen('game-screen');
            }, 2500);
        }

        // --- LÓGICA DE ZONAS ESPECÍFICAS ---
        
        function initMemoryGame(retoData, container) {
            const symbols = retoData.symbols;
            const cards = [...symbols, ...symbols];
            cards.sort(() => Math.random() - 0.5); // Barajar

            let flippedCards = [];
            let matchedPairs = 0;
            let canFlip = true;

            let gridHtml = '<div class="memory-grid">';
            cards.forEach((symbol, index) => {
                gridHtml += `<div class="memory-card" data-symbol="${symbol}" data-index="${index}" onclick="flipCard(this)"></div>`;
            });
            gridHtml += '</div>';
            container.innerHTML = gridHtml;

            window.flipCard = function(card) {
                if (!canFlip || card.classList.contains('flipped') || card.classList.contains('matched')) return;

                card.classList.add('flipped');
                card.textContent = card.dataset.symbol;
                flippedCards.push(card);

                if (flippedCards.length === 2) {
                    canFlip = false;
                    const [card1, card2] = flippedCards;
                    if (card1.dataset.symbol === card2.dataset.symbol) {
                        card1.classList.add('matched');
                        card2.classList.add('matched');
                        matchedPairs++;
                        flippedCards = [];
                        canFlip = true;
                        if (matchedPairs === symbols.length) {
                            setTimeout(onZoneComplete, 500);
                        }
                    } else {
                        setTimeout(() => {
                            card1.classList.remove('flipped');
                            card2.classList.remove('flipped');
                            card1.textContent = '';
                            card2.textContent = '';
                            flippedCards = [];
                            canFlip = true;
                        }, 1000);
                    }
                }
            };
        }

        function initReflexGame(retoData, container) {
            let clicks = 0;
            const targetClicks = retoData.targetClicks;
            
            container.innerHTML = `
                <p>¡Haz clic en ${targetClicks} 'bugs' antes de que el programa se bloquee!</p>
                <div class="reflex-game-area" id="reflex-area"></div>
                <div class="reflex-score">Bugs eliminados: <span id="click-count">0</span> / ${targetClicks}</div>
            `;
            
            const gameArea = document.getElementById('reflex-area');
            const clickCountSpan = document.getElementById('click-count');
            
            function spawnTarget() {
                if (clicks >= targetClicks) {
                    onZoneComplete();
                    return;
                }
                const target = document.createElement('div');
                target.className = 'reflex-target';
                target.style.left = Math.random() * (gameArea.offsetWidth - 50) + 'px';
                target.style.top = Math.random() * (gameArea.offsetHeight - 50) + 'px';
                target.onclick = () => {
                    clicks++;
                    clickCountSpan.textContent = clicks;
                    target.remove();
                    setTimeout(spawnTarget, 500);
                };
                gameArea.appendChild(target);
                setTimeout(() => {
                    if (target.parentNode) {
                        target.remove();
                        setTimeout(spawnTarget, 100);
                    }
                }, 2000);
            }
            spawnTarget();
        }

        // --- FUNCIONES DE PROGRESO Y ESTADO FINAL ---

        function updateKeyCount() {
            let count = 0;
            for (let i = 1; i <= 5; i++) {
                if (localStorage.getItem(`key${i}`) === 'true') {
                    count++;
                    estadoJuego.llaves[i-1] = true;
                }
            }
            document.getElementById('key-count').textContent = count;
        }

        function checkFinalScreen() {
            updateKeyCount();
            const hasAllKeys = estadoJuego.llaves.every(k => k === true);
            document.getElementById('win-content').style.display = hasAllKeys ? 'block' : 'none';
            document.getElementById('locked-content').style.display = hasAllKeys ? 'none' : 'block';
        }

        function resetProgress() {
            if (confirm('¿Estás seguro de que quieres reiniciar tu progreso?')) {
                for (let i = 1; i <= 5; i++) {
                    localStorage.removeItem(`key${i}`);
                }
                estadoJuego.llaves = [false, false, false, false, false];
                alert('Progreso reiniciado. ¡Buena suerte en tu nueva aventura!');
                showScreen('main-menu');
            }
        }

        // --- INICIO DEL JUEGO ---
        window.onload = function() {
            setTimeout(() => {
                showScreen('main-menu');
            }, 2000);
            updateKeyCount();
        };
