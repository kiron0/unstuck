#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<int> links(n + 1), mix(n + 1);
    for (int i = 1; i < n; i++) {
        int one, other;
        cin >> one >> other;
        links[one]++;
        links[other]++;
        mix[one] ^= other;
        mix[other] ^= one;
    }

    queue<int> outside;
    for (int house = 1; house <= n; house++) {
        if (links[house] == 1) outside.push(house);
    }
    vector<bool> busy(n + 1);
    int pairs = 0;
    while (!outside.empty()) {
        int house = outside.front();
        outside.pop();
        if (links[house] == 0) continue;
        int other = mix[house];
        if (!busy[house] && !busy[other]) {
            busy[house] = busy[other] = true;
            pairs++;
        }
        links[house] = 0;
        mix[other] ^= house;
        if (--links[other] == 1) outside.push(other);
    }
    cout << pairs << '\n';
}
