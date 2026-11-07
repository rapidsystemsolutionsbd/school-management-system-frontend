// request
`/sub-head-remove/students?year=1&section=11`


// response
data: {
    // selected students
    students: [
        {
            id: "1",
            studentId: "123",
            name: "John Doe",
            roll: "12345",
        }
    ]
    // all subheads
    subheads: [
        {
            id: "1",
            name: "Sub Head 1",
        }
    ]
}

// request
`/sections/class-version-shift-section`

// response
data: {
    [
        {
            id: "1",
            name: "Six-Bangla-Day-Doyel",//class-version-shift-section
        }
    ]

}

// request
`/year`

// response
data: {
    [
        {
            id: "1",
            name: "2026"
        }
    ]

}
// request
`/fee-sub-heads?feeHead=1`

// response
data: {
    [
        {
            id: "1",
            name: "2026"
        }
    ]

}

// request post
`/sub-head-remove`

data: {
    [
        {
            studentId: "1",
            feeSubHeads: ["1", "2"]
        }
    ]
}
