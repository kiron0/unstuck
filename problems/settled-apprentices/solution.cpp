#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<vector<int>> wishes(n, vector<int>(n)), places(n, vector<int>(n));
    for (auto& list : wishes) {
        for (int& workshop : list) {
            cin >> workshop;
            workshop--;
        }
    }
    for (auto& table : places) {
        for (int place = 0; place < n; place++) {
            int apprentice;
            cin >> apprentice;
            table[apprentice - 1] = place;
        }
    }

    vector<int> taken(n, -1), asked(n);
    for (int first = 0; first < n; first++) {
        int apprentice = first;
        while (apprentice >= 0) {
            int workshop = wishes[apprentice][asked[apprentice]++];
            int& holder = taken[workshop];
            if (holder < 0 || places[workshop][apprentice] < places[workshop][holder]) swap(apprentice, holder);
        }
    }

    for (int i = 0; i < n; i++) cout << (i ? " " : "") << wishes[i][asked[i] - 1] + 1;
    cout << '\n';
}
