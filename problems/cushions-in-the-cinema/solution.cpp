#include <bits/stdc++.h>
using namespace std;

struct Link {
    int target, room;
};

vector<Link> links;
vector<vector<int>> leaving;
vector<int> level, tried;

void connect(int from, int to, int there, int back) {
    leaving[from].push_back(int(links.size()));
    links.push_back({to, there});
    leaving[to].push_back(int(links.size()));
    links.push_back({from, back});
}

bool measure(int start, int end) {
    fill(level.begin(), level.end(), -1);
    level[start] = 0;
    queue<int> open;
    open.push(start);
    while (!open.empty()) {
        int place = open.front();
        open.pop();
        for (int link : leaving[place]) {
            if (links[link].room && level[links[link].target] < 0) {
                level[links[link].target] = level[place] + 1;
                open.push(links[link].target);
            }
        }
    }
    return level[end] >= 0;
}

int push(int place, int end, int most) {
    if (place == end) return most;
    for (int &i = tried[place]; i < int(leaving[place].size()); i++) {
        int link = leaving[place][i];
        int next = links[link].target;
        if (!links[link].room || level[next] != level[place] + 1) continue;
        int moved = push(next, end, min(most, links[link].room));
        if (!moved) continue;
        links[link].room -= moved;
        links[link ^ 1].room += moved;
        return moved;
    }
    return 0;
}

int main() {
    const int many = 1000000;
    int h, w;
    cin >> h >> w;
    vector<string> rows(h);
    for (string &row : rows) cin >> row;
    int start = h * w, end = start + 1;
    leaving.resize(end + 1);
    level.resize(end + 1);
    int tickets = 0;
    for (int r = 0; r < h; r++) {
        for (int c = 0; c < w; c++) {
            int seat = r * w + c;
            if (r + 1 < h) connect(seat, seat + w, 1, 1), tickets++;
            if (c + 1 < w) connect(seat, seat + 1, 1, 1), tickets++;
            if (rows[r][c] == '.') continue;
            if ((rows[r][c] == 'B') == ((r + c) % 2 == 0)) {
                connect(start, seat, many, 0);
            } else {
                connect(seat, end, many, 0);
            }
        }
    }
    while (measure(start, end)) {
        tried.assign(end + 1, 0);
        while (int moved = push(start, end, many)) tickets -= moved;
    }
    cout << tickets << '\n';
}
