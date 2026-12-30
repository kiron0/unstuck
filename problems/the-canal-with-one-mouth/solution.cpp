#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> canal;
    string moves;
    int arrived = 0;
    for (int i = 0; i < n; i++) {
        int boat;
        cin >> boat;
        while (arrived < boat) {
            canal.push_back(++arrived);
            moves += 'i';
        }
        if (canal.back() != boat) {
            cout << boat << '\n';
            return 0;
        }
        canal.pop_back();
        moves += 'o';
    }
    cout << moves << '\n';
}
