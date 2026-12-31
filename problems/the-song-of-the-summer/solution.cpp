#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    map<int, pair<int, int>> notes;
    int best = 0, shortest = 0;
    for (int i = 0; i < n; i++) {
        int song;
        cin >> song;
        auto &[plays, first] = notes.try_emplace(song, 0, i).first->second;
        plays++;
        int length = i - first + 1;
        if (plays > best || (plays == best && length < shortest)) {
            best = plays;
            shortest = length;
        }
    }
    cout << shortest << '\n';
}
