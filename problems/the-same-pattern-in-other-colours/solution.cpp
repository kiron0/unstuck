#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> first(n), second(n);
    for (int &colour : first) cin >> colour;
    for (int &colour : second) cin >> colour;
    map<int, int> lastFirst, lastSecond;
    for (int i = 0; i < n; i++) {
        int &one = lastFirst[first[i]];
        int &other = lastSecond[second[i]];
        if (one != other) {
            cout << i + 1 << '\n';
            return 0;
        }
        one = other = i + 1;
    }
    cout << 0 << '\n';
}
