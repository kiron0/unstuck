#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string ring;
    cin >> ring;
    int n = ring.size();
    queue<int> red, blue;
    for (int i = 0; i < n; i++) (ring[i] == 'R' ? red : blue).push(i);

    while (!red.empty() && !blue.empty()) {
        if (red.front() < blue.front()) red.push(red.front() + n);
        else blue.push(blue.front() + n);
        red.pop();
        blue.pop();
    }

    if (blue.empty()) cout << "Red " << red.size() << '\n';
    else cout << "Blue " << blue.size() << '\n';
}
