import React from 'react'

function Statistic({courseResults}){
    return(
        <>
            <div className="labal">
                <p>Average</p>
                <p>Min</p>
                <p>Max</p>
            </div>
            <div className="statistic">
                <h2>{(courseResults.reduce((sum, student) => sum + student.score, 0) / courseResults.length).toFixed(2)}</h2>
                <h2>{Math.min(...courseResults.map(student => student.score))}</h2>
                <h2>{Math.max(...courseResults.map(student => student.score))}</h2>
            </div>
        </>
    )
}

export default Statistic;