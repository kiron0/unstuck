#include <bits/stdc++.h>
using namespace std;

int main() {
    size_t n;
    string ribbons;
    cin >> n >> ribbons;
    vector<int> row;
    for (char ribbon : ribbons) row.push_back(ribbon == 'r' ? 0 : ribbon == 'g' ? 1 : 2);

    size_t jump = 1;
    while (jump * 3 < n) jump *= 3;
    while (row.size() > 1) {
        while (jump >= row.size()) jump /= 3;
        for (size_t i = 0; i + jump < row.size(); i++) row[i] = (6 - row[i] - row[i + jump]) % 3;
        row.resize(row.size() - jump);
    }
    cout << "rgb"[row[0]] << '\n';
}
