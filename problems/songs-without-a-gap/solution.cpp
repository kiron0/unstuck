#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, d;
    cin >> n >> m >> d;
    vector<int> song(n + 1), village(n + 1), leaving(d);
    for (int i = 1; i <= n; i++) cin >> song[i] >> village[i];
    vector<bool> gone(n + 1);
    for (int &musician : leaving) {
        cin >> musician;
        gone[musician] = true;
    }
    vector<vector<int>> villages(5002);
    for (int i = 1; i <= n; i++) {
        if (!gone[i]) villages[song[i]].push_back(village[i]);
    }
    vector<int> plays(m + 1), seen(m + 1);
    int round = 0;
    function<bool(int)> place = [&](int now) {
        for (int other : villages[now]) {
            if (seen[other] == round) continue;
            seen[other] = round;
            if (!plays[other] || place(plays[other])) {
                plays[other] = now;
                return true;
            }
        }
        return false;
    };
    vector<int> answers(d);
    int songs = 0;
    for (int evening = d - 1; evening >= 0; evening--) {
        while (round++, place(songs + 1)) songs++;
        answers[evening] = songs;
        villages[song[leaving[evening]]].push_back(village[leaving[evening]]);
    }
    for (int i = 0; i < d; i++) cout << answers[i] << (i + 1 < d ? ' ' : '\n');
}
