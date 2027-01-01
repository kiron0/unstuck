#include <bits/stdc++.h>
using namespace std;

int h, w;
vector<string> meadow;
vector<int> partner, asked;

bool pairUp(int field, int turn) {
    const int down[] = {0, 1, 0, -1}, across[] = {1, 0, -1, 0};
    for (int way = 0; way < 4; way++) {
        int r = field / w + down[way], c = field % w + across[way];
        if (r < 0 || r >= h || c < 0 || c >= w || meadow[r][c] == '#') continue;
        int near = r * w + c;
        if (asked[near] == turn) continue;
        asked[near] = turn;
        if (partner[near] < 0 || pairUp(partner[near], turn)) {
            partner[near] = field;
            return true;
        }
    }
    return false;
}

int main() {
    cin >> h >> w;
    meadow.resize(h);
    for (string &line : meadow) cin >> line;
    partner.assign(h * w, -1);
    asked.assign(h * w, -1);

    int tents = 0;
    for (int field = 0; field < h * w; field++) {
        if (meadow[field / w][field % w] == '#') continue;
        tents++;
        if ((field / w + field % w) % 2 == 0 && pairUp(field, field)) tents--;
    }
    cout << tents << '\n';
}
