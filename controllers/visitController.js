let visits = 0;

function recordVisit(req, res) {
    visits += 1;
    res.json({ visits });
}

module.exports = { recordVisit };
