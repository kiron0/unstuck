#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    priority_queue<int> crabs;
    while (n--) {
        int strength;
        cin >> strength;
        crabs.push(strength);
    }

    int fights = 0;
    while (crabs.size() > 1) {
        int first = crabs.top();
        crabs.pop();
        int second = crabs.top();
        crabs.pop();
        fights++;
        if (first > second) crabs.push(first - second);
    }
    cout << (crabs.empty() ? 0 : crabs.top()) << ' ' << fights << '\n';
}
