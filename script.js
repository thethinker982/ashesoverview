// Ashes series data from 2000 onwards
const ashesData = [
    {
        id: "2001",
        year: "2001",
        location: "England",
        dates: "July - August 2001",
        result: "England won 4-1",
        englandCaptain: "Nasser Hussain",
        australiaCaptain: "Ricky Ponting",
        matches: [
            {
                venue: "Edgbaston, Birmingham",
                result: "England won by 2 wickets",
                winner: "england",
                highlights: "Classic close finish with England chasing 281 to win"
            },
            {
                venue: "Lord's, London",
                result: "Australia won by 7 wickets",
                winner: "australia",
                highlights: "Australia's strong reply to England's 401"
            },
            {
                venue: "Old Trafford, Manchester",
                result: "England won by 2 wickets",
                winner: "england",
                highlights: "Another thrilling finish with England winning with 3 balls to spare"
            },
            {
                venue: "Trent Bridge, Nottingham",
                result: "Australia won by 8 wickets",
                winner: "australia",
                highlights: "Australia dominated with both bat and ball"
            },
            {
                venue: "The Oval, London",
                result: "England won by 9 wickets",
                winner: "england",
                highlights: "England sealed the series with dominant win"
            }
        ],
        stats: {
            topRunScorers: [
                { name: "Marcus Trescothick (ENG)", runs: 389, average: 55.57 },
                { name: "Michael Vaughan (ENG)", runs: 357, average: 44.63 },
                { name: "Ricky Ponting (AUS)", runs: 369, average: 52.71 }
            ],
            topWicketTakers: [
                { name: "Darren Gough (ENG)", wickets: 19, average: 23.68 },
                { name: "Glenn McGrath (AUS)", wickets: 18, average: 22.11 },
                { name: "Shane Warne (AUS)", wickets: 15, average: 25.80 }
            ]
        }
    },
    {
        id: "2002-03",
        year: "2002-03",
        location: "Australia",
        dates: "November 2002 - January 2003",
        result: "Australia won 4-1",
        englandCaptain: "Nasser Hussain",
        australiaCaptain: "Ricky Ponting",
        matches: [
            {
                venue: "WACA, Perth",
                result: "Australia won by 7 wickets",
                winner: "australia",
                highlights: "Australia's strong start to the series"
            },
            {
                venue: "MCG, Melbourne",
                result: "Australia won by 7 wickets",
                winner: "australia",
                highlights: "Boxing Day Test with Australia dominating"
            },
            {
                venue: "SCG, Sydney",
                result: "England won by 14 runs",
                winner: "england",
                highlights: "Tight finish with England's batsmen showing resilience"
            },
            {
                venue: "Brisbane",
                result: "Australia won by 5 wickets",
                winner: "australia",
                highlights: "Australia regained control of the series"
            },
            {
                venue: "Adelaide",
                result: "Australia won by 214 runs",
                winner: "australia",
                highlights: "Dominant Australian performance to win series 4-1"
            }
        ],
        stats: {
            topRunScorers: [
                { name: "Ricky Ponting (AUS)", runs: 553, average: 69.13 },
                { name: "Marcus Trescothick (ENG)", runs: 426, average: 47.33 },
                { name: "Adam Gilchrist (AUS)", runs: 388, average: 64.67 }
            ],
            topWicketTakers: [
                { name: "Glenn McGrath (AUS)", wickets: 29, average: 18.52 },
                { name: "Shane Warne (AUS)", wickets: 21, average: 24.43 },
                { name: "Darren Gough (ENG)", wickets: 15, average: 22.13 }
            ]
        }
    },
    {
        id: "2005",
        year: "2005",
        location: "England",
        dates: "July - September 2005",
        result: "England won 2-1",
        englandCaptain: "Michael Vaughan",
        australiaCaptain: "Ricky Ponting",
        matches: [
            {
                venue: "Lord's, London",
                result: "Australia won by 3 wickets",
                winner: "australia",
                highlights: "Close finish with Australia chasing 139 in final session"
            },
            {
                venue: "Edgbaston, Birmingham",
                result: "England won by 2 runs",
                winner: "england",
                highlights: "Most thrilling Ashes Test ever, won by 2 runs"
            },
            {
                venue: "Old Trafford, Manchester",
                result: "Match drawn",
                winner: "draw",
                highlights: "Rain affected, series level at 1-1"
            },
            {
                venue: "Trent Bridge, Nottingham",
                result: "England won by 7 wickets",
                winner: "england",
                highlights: "England took 3-1 lead with dominant bowling"
            },
            {
                venue: "The Oval, London",
                result: "England won by 3 wickets",
                winner: "england",
                highlights: "England secured series with thrilling win"
            }
        ],
        stats: {
            topRunScorers: [
                { name: "Andrew Strauss (ENG)", runs: 433, average: 61.86 },
                { name: "Kevin Pietersen (ENG)", runs: 389, average: 48.63 },
                { name: "Ricky Ponting (AUS)", runs: 439, average: 54.88 }
            ],
            topWicketTakers: [
                { name: "Andrew Flintoff (ENG)", wickets: 24, average: 23.25 },
                { name: "Shaun Tait (AUS)", wickets: 23, average: 18.13 },
                { name: "Steve Harmison (ENG)", wickets: 17, average: 24.24 }
            ]
        }
    },
    {
        id: "2006-07",
        year: "2006-07",
        location: "Australia",
        dates: "November 2006 - January 2007",
        result: "Australia won 5-0",
        englandCaptain: "Michael Vaughan",
        australiaCaptain: "Ricky Ponting",
        matches: [
            {
                venue: "WACA, Perth",
                result: "Australia won by 206 runs",
                winner: "australia",
                highlights: "Australia's dominant start to the series"
            },
            {
                venue: "MCG, Melbourne",
                result: "Australia won by 207 runs",
                winner: "australia",
                highlights: "Another comprehensive Australian victory"
            },
            {
                venue: "SCG, Sydney",
                result: "Australia won by 208 runs",
                winner: "australia",
                highlights: "Historic 3-0 lead for Australia"
            },
            {
                venue: "Brisbane",
                result: "Australia won by 60 runs",
                winner: "australia",
                highlights: "Australia took unassailable 4-0 lead"
            },
            {
                venue: "Adelaide",
                result: "Australia won by 6 wickets",
                winner: "australia",
                highlights: "Australia completed historic whitewash"
            }
        ],
        stats: {
            topRunScorers: [
                { name: "Ricky Ponting (AUS)", runs: 576, average: 82.29 },
                { name: "Michael Vaughan (ENG)", runs: 477, average: 43.36 },
                { name: "Ian Bell (ENG)", runs: 383, average: 38.30 }
            ],
            topWicketTakers: [
                { name: "Glenn McGrath (AUS)", wickets: 26, average: 20.04 },
                { name: "Shane Warne (AUS)", wickets: 40, average: 26.25 },
                { name: "Steve Harmison (ENG)", wickets: 11, average: 37.36 }
            ]
        }
    },
    {
        id: "2009",
        year: "2009",
        location: "England",
        dates: "May - August 2009",
        result: "England won 2-1",
        englandCaptain: "Andrew Strauss",
        australiaCaptain: "Ricky Ponting",
        matches: [
            {
                venue: "Sophia Gardens, Cardiff",
                result: "England won by 6 wickets",
                winner: "england",
                highlights: "England's strong start with rain affecting play"
            },
            {
                venue: "Lord's, London",
                result: "Australia won by 7 wickets",
                winner: "australia",
                highlights: "Australia leveled the series"
            },
            {
                venue: "Old Trafford, Manchester",
                result: "England won by 159 runs",
                winner: "england",
                highlights: "England's dominant bowling performance"
            },
            {
                venue: "Trent Bridge, Nottingham",
                result: "Match drawn",
                winner: "draw",
                highlights: "Rain affected, series still in balance"
            },
            {
                venue: "The Oval, London",
                result: "England won by 197 runs",
                winner: "england",
                highlights: "England secured series victory"
            }
        ],
        stats: {
            topRunScorers: [
                { name: "Jonathan Trott (ENG)", runs: 465, average: 66.43 },
                { name: "Ricky Ponting (AUS)", runs: 440, average: 44.00 },
                { name: "Kevin Pietersen (ENG)", runs: 310, average: 44.29 }
            ],
            topWicketTakers: [
                { name: "Mitchell Johnson (AUS)", wickets: 31, average: 21.52 },
                { name: "James Anderson (ENG)", wickets: 18, average: 26.83 },
                { name: "Stuart Broad (ENG)", wickets: 17, average: 23.29 }
            ]
        }
    },
    {
        id: "2010-11",
        year: "2010-11",
        location: "Australia",
        dates: "November 2010 - January 2011",
        result: "Australia won 3-1",
        englandCaptain: "Andrew Strauss",
        australiaCaptain: "Ricky Ponting",
        matches: [
            {
                venue: "Brisbane",
                result: "Australia won by 381 runs",
                winner: "australia",
                highlights: "Australia's dominant start with big first innings lead"
            },
            {
                venue: "Adelaide",
                result: "England won by 7 wickets",
                winner: "england",
                highlights: "England bounced back with strong bowling"
            },
            {
                venue: "Perth",
                result: "Australia won by 150 runs",
                winner: "australia",
                highlights: "Australia retook series lead"
            },
            {
                venue: "Melbourne",
                result: "Australia won by 7 wickets",
                winner: "australia",
                highlights: "Australia secured series victory"
            },
            {
                venue: "Sydney",
                result: "Match drawn",
                winner: "draw",
                highlights: "Series concluded with Australia as winners"
            }
        ],
        stats: {
            topRunScorers: [
                { name: "Mike Hussey (AUS)", runs: 443, average: 63.29 },
                { name: "Alastair Cook (ENG)", runs: 558, average: 50.73 },
                { name: "Ricky Ponting (AUS)", runs: 395, average: 43.89 }
            ],
            topWicketTakers: [
                { name: "Peter Siddle (AUS)", wickets: 21, average: 26.14 },
                { name: "James Anderson (ENG)", wickets: 22, average: 29.00 },
                { name: "Ryan Harris (AUS)", wickets: 20, average: 24.10 }
            ]
        }
    },
    {
        id: "2013",
        year: "2013",
        location: "England",
        dates: "July - September 2013",
        result: "England won 3-0",
        englandCaptain: "Alastair Cook",
        australiaCaptain: "Michael Clarke",
        matches: [
            {
                venue: "Trent Bridge, Nottingham",
                result: "England won by 14 runs",
                winner: "england",
                highlights: "Tight finish with England defending small total"
            },
            {
                venue: "Lord's, London",
                result: "England won by 347 runs",
                winner: "england",
                highlights: "England's dominant bowling performance"
            },
            {
                venue: "Old Trafford, Manchester",
                result: "England won by 253 runs",
                winner: "england",
                highlights: "England completed whitewash of Australia"
            },
            {
                venue: "Chester-le-Street",
                result: "Match drawn",
                winner: "draw",
                highlights: "Rain affected, no result"
            },
            {
                venue: "The Oval, London",
                result: "Match drawn",
                winner: "draw",
                highlights: "Series concluded with historic England whitewash"
            }
        ],
        stats: {
            topRunScorers: [
                { name: "Michael Clarke (AUS)", runs: 329, average: 47.00 },
                { name: "Ian Bell (ENG)", runs: 318, average: 45.43 },
                { name: "Alastair Cook (ENG)", runs: 297, average: 42.43 }
            ],
            topWicketTakers: [
                { name: "Mitchell Johnson (AUS)", wickets: 37, average: 19.95 },
                { name: "Alastair Cook (ENG)", wickets: 6, average: 33.50 },
                { name: "Tim Bresnan (ENG)", wickets: 16, average: 25.88 }
            ]
        }
    },
    {
        id: "2015",
        year: "2015",
        location: "England",
        dates: "July - September 2015",
        result: "England won 3-2",
        englandCaptain: "Alastair Cook",
        australiaCaptain: "Michael Clarke / Steve Smith",
        matches: [
            {
                venue: "Cardiff",
                result: "Australia won by 4 wickets",
                winner: "australia",
                highlights: "Australia's strong start under new leadership"
            },
            {
                venue: "Lord's, London",
                result: "England won by 4 wickets",
                winner: "england",
                highlights: "England leveled the series"
            },
            {
                venue: "Edgbaston, Birmingham",
                result: "Match drawn",
                winner: "draw",
                highlights: "Rain affected with crucial England 3rd wicket partnership"
            },
            {
                venue: "Trent Bridge, Nottingham",
                result: "England won by 7 wickets",
                winner: "england",
                highlights: "England took 2-1 lead"
            },
            {
                venue: "The Oval, London",
                result: "England won by 281 runs",
                winner: "england",
                highlights: "England sealed series victory"
            }
        ],
        stats: {
            topRunScorers: [
                { name: "Steve Smith (AUS)", runs: 448, average: 64.00 },
                { name: "Joe Root (ENG)", runs: 447, average: 63.86 },
                { name: "David Warner (AUS)", runs: 437, average: 48.56 }
            ],
            topWicketTakers: [
                { name: "James Anderson (ENG)", wickets: 20, average: 24.80 },
                { name: "Mitchell Starc (AUS)", wickets: 18, average: 21.28 },
                { name: "Ben Stokes (ENG)", wickets: 16, average: 25.88 }
            ]
        }
    },
    {
        id: "2017-18",
        year: "2017-18",
        location: "Australia",
        dates: "November 2017 - January 2018",
        result: "Australia won 4-0",
        englandCaptain: "Joe Root",
        australiaCaptain: "Steve Smith",
        matches: [
            {
                venue: "Brisbane",
                result: "Australia won by 60 runs",
                winner: "australia",
                highlights: "Australia took early lead in controversial series"
            },
            {
                venue: "Adelaide",
                result: "Australia won by 124 runs",
                winner: "australia",
                highlights: "Australia dominated with strong batting performance"
            },
            {
                venue: "Perth",
                result: "Australia won by 10 wickets",
                winner: "australia",
                highlights: "Australia completed series whitewash"
            },
            {
                venue: "Melbourne",
                result: "Match drawn",
                winner: "draw",
                highlights: "Rain affected, Australia already sealed series"
            },
            {
                venue: "Sydney",
                result: "Australia won by 120 runs",
                winner: "australia",
                highlights: "Australia completed dominant 4-0 series win"
            }
        ],
        stats: {
            topRunScorers: [
                { name: "Steve Smith (AUS)", runs: 774, average: 144.81 },
                { name: "David Warner (AUS)", runs: 579, average: 52.64 },
                { name: "Joe Root (ENG)", runs: 405, average: 31.15 }
            ],
            topWicketTakers: [
                { name: "Pat Cummins (AUS)", wickets: 29, average: 23.14 },
                { name: "Josh Hazlewood (AUS)", wickets: 24, average: 24.04 },
                { name: "James Anderson (ENG)", wickets: 11, average: 29.00 }
            ]
        }
    },
    {
        id: "2019",
        year: "2019",
        location: "England",
        dates: "August - September 2019",
        result: "Drawn 2-2",
        englandCaptain: "Joe Root",
        australiaCaptain: "Tim Paine",
        matches: [
            {
                venue: "Lord's, London",
                result: "Match drawn",
                winner: "draw",
                highlights: "James Anderson's 600th Test wicket milestone"
            },
            {
                venue: "Edgbaston, Birmingham",
                result: "England won by 1 wicket",
                winner: "england",
                highlights: "Ben Stokes' incredible innings to win with 1 wicket remaining"
            },
            {
                venue: "Headingley, Leeds",
                result: "England won by 1 wicket",
                winner: "england",
                highlights: "Ben Stokes' heroics again, chasing 359 to win with 1 wicket left"
            },
            {
                venue: "Old Trafford, Manchester",
                result: "Australia won by 185 runs",
                winner: "australia",
                highlights: "Australia avoided whitewash with strong bowling"
            },
            {
                venue: "The Oval, London",
                result: "Match drawn",
                winner: "draw",
                highlights: "Series concluded as 2-2 draw"
            }
        ],
        stats: {
            topRunScorers: [
                { name: "Steve Smith (AUS)", runs: 778, average: 111.14 },
                { name: "David Warner (AUS)", runs: 443, average: 55.38 },
                { name: "Joe Root (ENG)", runs: 558, average: 62.00 }
            ],
            topWicketTakers: [
                { name: "Pat Cummins (AUS)", wickets: 29, average: 22.28 },
                { name: "James Anderson (ENG)", wickets: 16, average: 22.88 },
                { name: "Jofra Archer (ENG)", wickets: 20, average: 27.20 }
            ]
        }
    },
    {
        id: "2021-22",
        year: "2021-22",
        location: "Australia",
        dates: "December 2021 - January 2022",
        result: "Australia won 4-0",
        englandCaptain: "Joe Root",
        australiaCaptain: "Pat Cummins",
        matches: [
            {
                venue: "Adelaide",
                result: "Australia won by 12 wickets",
                winner: "australia",
                highlights: "Strong Australian performance to take early lead"
            },
            {
                venue: "Melbourne",
                result: "Australia won by 275 runs",
                winner: "australia",
                highlights: "Australia dominated with both bat and ball"
            },
            {
                venue: "Sydney",
                result: "Australia won by 146 runs",
                winner: "australia",
                highlights: "Australia sealed series with strong batting"
            },
            {
                venue: "Brisbane",
                result: "Australia won by 6 wickets",
                winner: "australia",
                highlights: "Australia completed dominant series win"
            }
        ],
        stats: {
            topRunScorers: [
                { name: "Travis Head (AUS)", runs: 386, average: 64.33 },
                { name: "Steve Smith (AUS)", runs: 364, average: 91.00 },
                { name: "David Warner (AUS)", runs: 277, average: 39.57 }
            ],
            topWicketTakers: [
                { name: "Pat Cummins (AUS)", wickets: 21, average: 18.05 },
                { name: "Nathan Lyon (AUS)", wickets: 21, average: 23.43 },
                { name: "Josh Hazlewood (AUS)", wickets: 18, average: 18.39 }
            ]
        }
    }
];

// Function to generate navigation
function generateNavigation() {
    const navContainer = document.getElementById('series-nav');
    
    ashesData.forEach(series => {
        const li = document.createElement('li');
        const link = document.createElement('a');
        link.href = `#${series.id}`;
        link.textContent = series.year;
        link.addEventListener('click', (e) => {
            e.preventDefault();
            showSeries(series.id);
            // Update active class on links
            document.querySelectorAll('#series-nav a').forEach(a => a.classList.remove('active'));
            link.classList.add('active');
        });
        li.appendChild(link);
        navContainer.appendChild(li);
    });
    
    // Show the most recent series by default
    if (ashesData.length > 0) {
        showSeries(ashesData[ashesData.length - 1].id);
        const mostRecentLink = document.querySelector(`#series-nav a[href="#${ashesData[ashesData.length - 1].id}"]`);
        if (mostRecentLink) {
            mostRecentLink.classList.add('active');
        }
    }
}

// Function to show a specific series
function showSeries(seriesId) {
    const series = ashesData.find(s => s.id === seriesId);
    if (!series) return;
    
    const contentContainer = document.getElementById('content');
    contentContainer.innerHTML = '';
    
    // Create series section
    const section = document.createElement('section');
    section.className = 'series-section active';
    
    // Series header
    const header = document.createElement('div');
    header.className = 'series-header';
    header.innerHTML = `
        <h2>${series.year} Ashes Series</h2>
        <p class="series-result">${series.result}</p>
        <p><strong>Venue:</strong> ${series.location} | <strong>Dates:</strong> ${series.dates}</p>
    `;
    section.appendChild(header);
    
    // Captains section
    const captainsSection = document.createElement('div');
    captainsSection.className = 'captains';
    captainsSection.innerHTML = `
        <div class="captain england">
            <h4>England Captain</h4>
            <p>${series.englandCaptain}</p>
        </div>
        <div class="captain australia">
            <h4>Australia Captain</h4>
            <p>${series.australiaCaptain}</p>
        </div>
    `;
    section.appendChild(captainsSection);
    
    // Matches section
    const matchesSection = document.createElement('div');
    matchesSection.className = 'matches';
    matchesSection.innerHTML = `<h3>Match Results</h3>`;
    
    series.matches.forEach(match => {
        const matchDiv = document.createElement('div');
        matchDiv.className = `match winner-${match.winner}`;
        matchDiv.innerHTML = `
            <h4>${match.venue}</h4>
            <p><strong>Result:</strong> ${match.result}</p>
            <p><em>Highlights:</em> ${match.highlights}</p>
        `;
        matchesSection.appendChild(matchDiv);
    });
    
    section.appendChild(matchesSection);
    
    // Stats section
    const statsSection = document.createElement('div');
    statsSection.className = 'stats';
    statsSection.innerHTML = `<h3>Key Statistics</h3>`;
    
    // Top run scorers
    const topRunScorersDiv = document.createElement('div');
    topRunScorersDiv.className = 'stat-card';
    topRunScorersDiv.innerHTML = `
        <h4>Top Run Scorers</h4>
        ${series.stats.topRunScorers.map(scorer => `
            <div class="stat-item">
                <span>${scorer.name}</span>
                <span>${scorer.runs} runs (${scorer.average})</span>
            </div>
        `).join('')}
    `;
    
    // Top wicket takers
    const topWicketTakersDiv = document.createElement('div');
    topWicketTakersDiv.className = 'stat-card';
    topWicketTakersDiv.innerHTML = `
        <h4>Top Wicket Takers</h4>
        ${series.stats.topWicketTakers.map(taker => `
            <div class="stat-item">
                <span>${taker.name}</span>
                <span>${taker.wickets} wickets (${taker.average})</span>
            </div>
        `).join('')}
    `;
    
    const statsGrid = document.createElement('div');
    statsGrid.className = 'stats-grid';
    statsGrid.appendChild(topRunScorersDiv);
    statsGrid.appendChild(topWicketTakersDiv);
    
    statsSection.appendChild(statsGrid);
    section.appendChild(statsSection);
    
    contentContainer.appendChild(section);
    
    // Scroll to top of content
    contentContainer.scrollIntoView({ behavior: 'smooth' });
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    generateNavigation();
});